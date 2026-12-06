import { FormEvent, useState } from "react";
import { CheckCircle2, Download, Mail, MapPin, Phone, Send } from "lucide-react";
import { COMPANY_INFO, SERVICE_PRACTICES, TARGET_SECTORS } from "../data/consultingData";
import { EnquiryConfirmation, EnquiryFormData } from "../types/site";
import { triggerCapabilityStatementDownload } from "../utils/capabilityPdf";

interface ContactPageProps {
  initialServiceArea?: string;
  onOpenCapabilityPreview: () => void;
}

const SERVICE_OPTIONS = [
  ...SERVICE_PRACTICES.map((p) => p.title),
  "Custom Scope / Task Order",
  "Prime / Subcontractor Teaming",
];

export function ContactPage({
  initialServiceArea = "",
  onOpenCapabilityPreview,
}: ContactPageProps) {
  const [formData, setFormData] = useState<EnquiryFormData>({
    fullName: "",
    organization: "",
    email: "",
    phone: "",
    agencyType: TARGET_SECTORS[0],
    serviceArea: initialServiceArea || SERVICE_OPTIONS[0],
    message: "",
    recipientEmail: COMPANY_INFO.email,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<EnquiryConfirmation | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    if (formData.fullName.trim().length < 2) {
      setErrorMessage("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setErrorMessage("Please enter a valid business or agency email address.");
      return;
    }
    if (formData.phone.replace(/\D/g, "").length < 7) {
      setErrorMessage("Please enter a valid phone number.");
      return;
    }
    if (formData.message.trim().length < 10) {
      setErrorMessage("Please provide at least a brief description of your training or compliance need.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMessage(data.error || "Unable to submit your request. Please verify all fields.");
        return;
      }

      setConfirmation({
        referenceId: data.referenceId,
        submittedAt: data.submittedAt,
        targetInbox: data.targetInbox,
        summary: data.summary,
      });
    } catch {
      setErrorMessage(
        "Network error while submitting your consultation request. Please try again or email us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setConfirmation(null);
    setErrorMessage(null);
    setFormData((prev) => ({
      ...prev,
      fullName: "",
      organization: "",
      email: "",
      phone: "",
      message: "",
    }));
  };

  const mailtoHref = `mailto:${encodeURIComponent(
    formData.recipientEmail || COMPANY_INFO.email
  )}?subject=${encodeURIComponent(
    `Consultation Request: ${formData.serviceArea}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.fullName}\nOrganization: ${formData.organization}\nPhone: ${formData.phone}\nSector: ${formData.agencyType}\n\n${formData.message}`
  )}`;

  return (
    <div>
      {/* Header */}
      <section className="bg-[#0B1F3A] text-white py-16 lg:py-20 border-b border-[#132F54]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-[#C89B3C] uppercase tracking-wider">
              Contact & Consultation
            </p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-tight leading-[1.12] text-balance">
              Schedule a strategic consultation or capability briefing
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Connect directly with Sesson Strategic Solutions LLC regarding military training,
              Section 508 compliance, leadership seminars, or government teaming opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-[#F3F5F7] py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Direct Contact Details & Capability Download */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#E5E9EE] rounded-sm p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
                    Direct Contracting Contact
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Principal responses for agency inquiries, RFIs, and training schedules within{" "}
                    <span className="font-semibold text-[#0B1F3A]">{COMPANY_INFO.responseSla}</span>.
                  </p>
                </div>

                <dl className="space-y-4 pt-4 border-t border-[#E5E9EE] text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#004E92] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Phone
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#0B1F3A] tabular-nums">
                        <a
                          href={`tel:${COMPANY_INFO.phone.replace(/\D/g, "")}`}
                          className="hover:text-[#004E92]"
                        >
                          {COMPANY_INFO.phone}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#004E92] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Business Email
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#0B1F3A]">
                        <a
                          href={`mailto:${COMPANY_INFO.email}`}
                          className="hover:text-[#004E92] break-all"
                        >
                          {COMPANY_INFO.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#004E92] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Operations
                      </dt>
                      <dd className="mt-0.5 text-slate-700">{COMPANY_INFO.headquarters}</dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="bg-[#0B1F3A] text-white rounded-sm p-6 sm:p-8 space-y-4">
                <p className="text-xs font-semibold text-[#C89B3C] uppercase tracking-wider">
                  Capability Package
                </p>
                <h3 className="font-display text-lg font-bold">
                  Need our NAICS codes and past performance brief?
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Download our formatted one-page Capability Statement PDF for procurement files or
                  teaming evaluations.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={triggerCapabilityStatementDownload}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0B1F3A] bg-[#C89B3C] hover:bg-[#d8ab4c] rounded transition-colors min-h-[40px] cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    Download PDF
                  </button>
                  <button
                    type="button"
                    onClick={onOpenCapabilityPreview}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white border border-white/25 hover:bg-white/10 rounded transition-colors min-h-[40px] cursor-pointer"
                  >
                    Preview Sheet
                  </button>
                </div>
              </div>
            </aside>

            {/* Right Column: Integrated Consultation Enquiry Form */}
            <div className="lg:col-span-7 bg-white border border-[#E5E9EE] rounded-sm p-6 sm:p-8 lg:p-10">
              {confirmation ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#004E92] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                        Consultation Request Recorded
                      </h2>
                      <p className="text-sm text-slate-600">
                        Your enquiry has been validated and routed to{" "}
                        <span className="font-semibold text-[#0B1F3A]">
                          {confirmation.targetInbox}
                        </span>
                        .
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#F3F5F7] border border-[#E5E9EE] rounded-sm p-5 space-y-3 text-sm">
                    <div className="flex flex-wrap justify-between gap-2 pb-3 border-b border-[#E5E9EE]">
                      <span className="text-slate-600">Reference Number</span>
                      <span className="font-mono font-semibold text-[#0B1F3A] tabular-nums">
                        {confirmation.referenceId}
                      </span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="text-slate-600">Submitted By</span>
                      <span className="font-medium text-[#0B1F3A]">
                        {confirmation.summary.fullName} ({confirmation.summary.organization})
                      </span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="text-slate-600">Requested Practice</span>
                      <span className="font-medium text-[#0B1F3A]">
                        {confirmation.summary.serviceArea}
                      </span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="text-slate-600">Reply Email</span>
                      <span className="font-medium text-[#0B1F3A]">
                        {confirmation.summary.email}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#004E92] rounded transition-colors min-h-[42px] cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] bg-[#F3F5F7] hover:bg-[#E5E9EE] rounded transition-colors min-h-[42px]"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      Also Open in Email Client
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="space-y-1.5 pb-4 border-b border-[#E5E9EE]">
                    <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                      Request Consultation
                    </h2>
                    <p className="text-sm text-slate-600">
                      Complete the form below to coordinate a discovery call, readiness seminar, or
                      Section 508 assessment.
                    </p>
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="p-4 bg-red-50 border border-red-200 rounded-sm text-sm text-red-900 font-medium"
                    >
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="fullName" className="block text-xs font-semibold text-[#0B1F3A]">
                        Full Name <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Col. Marcus Vance (Ret.) / Jane Smith"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-sm focus:border-[#004E92] focus:outline-none min-h-[42px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="organization" className="block text-xs font-semibold text-[#0B1F3A]">
                        Agency / Organization
                      </label>
                      <input
                        id="organization"
                        name="organization"
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="Department, Command, or Firm Name"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-sm focus:border-[#004E92] focus:outline-none min-h-[42px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="email" className="block text-xs font-semibold text-[#0B1F3A]">
                        Business or Agency Email <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@agency.gov"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-sm focus:border-[#004E92] focus:outline-none min-h-[42px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="block text-xs font-semibold text-[#0B1F3A]">
                        Phone Number <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(703) 555-0140"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-sm focus:border-[#004E92] focus:outline-none min-h-[42px] tabular-nums"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="agencyType" className="block text-xs font-semibold text-[#0B1F3A]">
                        Organization Sector
                      </label>
                      <select
                        id="agencyType"
                        name="agencyType"
                        value={formData.agencyType}
                        onChange={(e) => setFormData({ ...formData, agencyType: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-sm focus:border-[#004E92] focus:outline-none min-h-[42px]"
                      >
                        {TARGET_SECTORS.map((sector) => (
                          <option key={sector} value={sector}>
                            {sector}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="serviceArea" className="block text-xs font-semibold text-[#0B1F3A]">
                        Primary Service Interest <span className="text-red-700">*</span>
                      </label>
                      <select
                        id="serviceArea"
                        name="serviceArea"
                        required
                        value={formData.serviceArea}
                        onChange={(e) => setFormData({ ...formData, serviceArea: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-sm focus:border-[#004E92] focus:outline-none min-h-[42px]"
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="block text-xs font-semibold text-[#0B1F3A]">
                      Mission Scope & Timeline <span className="text-red-700">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Briefly describe your training objectives, Section 508 remediation volume, cohort size, or target delivery window."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-sm focus:border-[#004E92] focus:outline-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">
                      Direct routing to <span className="font-medium text-slate-700">{formData.recipientEmail}</span>
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#004E92] disabled:opacity-60 rounded transition-colors min-h-[44px] whitespace-nowrap cursor-pointer"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      {isSubmitting ? "Submitting Request..." : "Request Consultation"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
