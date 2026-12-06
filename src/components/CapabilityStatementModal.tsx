import { useEffect } from "react";
import { Download, Printer, X } from "lucide-react";
import { COMPANY_INFO, SERVICE_PRACTICES, TARGET_SECTORS } from "../data/consultingData";
import { triggerCapabilityStatementDownload } from "../utils/capabilityPdf";

interface CapabilityStatementModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestConsultation: () => void;
}

export function CapabilityStatementModal({
  isOpen,
  onClose,
  onRequestConsultation,
}: CapabilityStatementModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="capability-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061326]/75 backdrop-blur-xs p-4 sm:p-6 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl bg-white rounded-md shadow-2xl border border-[#E5E9EE] overflow-hidden my-auto max-h-[90vh] flex flex-col">
        {/* Modal Action Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-[#F3F5F7] border-b border-[#E5E9EE]">
          <div>
            <h2 id="capability-modal-title" className="font-display text-base font-bold text-[#0B1F3A]">
              Executive Capability Statement
            </h2>
            <p className="text-xs text-slate-600">
              {COMPANY_INFO.legalName} · {COMPANY_INFO.designation}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#0B1F3A] bg-white border border-[#E5E9EE] hover:bg-slate-50 rounded transition-colors min-h-[38px] cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              Print Brief
            </button>
            <button
              type="button"
              onClick={triggerCapabilityStatementDownload}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] hover:bg-[#004E92] rounded transition-colors min-h-[38px] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Download PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close capability statement preview"
              className="inline-flex items-center justify-center w-9 h-9 text-slate-600 hover:text-[#0B1F3A] hover:bg-slate-200/60 rounded transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable 1-Page Executive Sheet */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-8 text-[#0B1F3A]">
          <div className="bg-[#0B1F3A] text-white p-6 sm:p-8 rounded-sm border-b-4 border-[#C89B3C]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#C89B3C] tracking-wide">
                  {COMPANY_INFO.designation}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mt-1">
                  {COMPANY_INFO.legalName}
                </h3>
                <p className="text-sm text-slate-200 mt-1">{COMPANY_INFO.tagline}</p>
              </div>
              <div className="text-xs text-slate-300 sm:text-right space-y-1 tabular-nums">
                <p>{COMPANY_INFO.headquarters}</p>
                <p>{COMPANY_INFO.phone}</p>
                <p>{COMPANY_INFO.email}</p>
              </div>
            </div>
          </div>

          <section className="space-y-2">
            <h4 className="font-display text-sm font-bold text-[#004E92] uppercase tracking-wider pb-1.5 border-b border-[#E5E9EE]">
              Company Overview
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed">
              Sesson Strategic Solutions LLC is a Veteran-Owned Small Business providing mission-ready
              training, Section 508 accessibility compliance, leadership development, and executive
              seminars. We partner with Department of Defense commands, federal and state agencies,
              prime contractors, educational institutions, and commercial enterprises to strengthen
              operational readiness and regulatory compliance.
            </p>
          </section>

          <section className="space-y-4">
            <h4 className="font-display text-sm font-bold text-[#004E92] uppercase tracking-wider pb-1.5 border-b border-[#E5E9EE]">
              Core Competencies
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SERVICE_PRACTICES.map((practice) => (
                <div key={practice.id} className="space-y-2">
                  <p className="font-display text-sm font-bold text-[#0B1F3A]">
                    {practice.indexNumber}. {practice.title}
                  </p>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {practice.offerings.map((item) => (
                      <li key={item.title} className="flex items-start gap-2">
                        <span className="text-[#C89B3C] font-bold" aria-hidden="true">
                          &ndash;
                        </span>
                        <span>{item.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section className="space-y-2.5">
              <h4 className="font-display text-sm font-bold text-[#004E92] uppercase tracking-wider pb-1.5 border-b border-[#E5E9EE]">
                NAICS Codes
              </h4>
              <dl className="space-y-2 text-xs">
                {COMPANY_INFO.naicsCodes.map((item) => (
                  <div key={item.code} className="flex gap-3">
                    <dt className="font-mono font-semibold text-[#0B1F3A] tabular-nums shrink-0">
                      {item.code}
                    </dt>
                    <dd className="text-slate-700">{item.label}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="space-y-2.5">
              <h4 className="font-display text-sm font-bold text-[#004E92] uppercase tracking-wider pb-1.5 border-b border-[#E5E9EE]">
                Clients & Sectors Served
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                {TARGET_SECTORS.join(" · ")}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestConsultation();
                  }}
                  className="inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-[#004E92] hover:bg-[#0B1F3A] rounded transition-colors cursor-pointer"
                >
                  Schedule Contracting Briefing
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
