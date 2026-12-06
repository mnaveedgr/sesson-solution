import { ArrowRight, Download } from "lucide-react";
import { ResilientImage } from "../components/ResilientImage";
import {
  COMPANY_INFO,
  HERO_MEDIA,
  LEADERSHIP_VALUES,
  TARGET_SECTORS,
} from "../data/consultingData";
import { PageRoute } from "../types/site";
import { triggerCapabilityStatementDownload } from "../utils/capabilityPdf";

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenCapabilityPreview: () => void;
}

export function AboutPage({ onNavigate, onOpenCapabilityPreview }: AboutPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#0B1F3A] text-white py-16 lg:py-20 border-b border-[#132F54]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-[#C89B3C] uppercase tracking-wider">
              About {COMPANY_INFO.legalName}
            </p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-tight leading-[1.12] text-balance">
              Built on military leadership. Proven in federal and enterprise advisory.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {COMPANY_INFO.tagline} We bridge operational military discipline with practical
              compliance, training, and organizational execution.
            </p>
          </div>
        </div>
      </section>

      {/* Veteran-Owned Story & Mission */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E5E9EE]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#004E92] uppercase tracking-wider">
                  Our Mission & Heritage
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tracking-tight">
                  Veteran-owned accountability for high-consequence missions
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                <p>
                  Sesson Strategic Solutions LLC was established to bring the rigor of military
                  planning, staff coordination, and leadership accountability into federal
                  modernization, defense readiness, and workforce development engagements.
                </p>
                <p>
                  Our leadership team understands firsthand the operational tempo of military units,
                  the regulatory precision required by federal contracting officers, and the
                  organizational clarity executives need when executing complex mandates.
                </p>
                <p>
                  Whether preparing headquarters staff for multi-echelon readiness exercises,
                  remediating mission-critical agency portals to Section 508 standards, or guiding
                  senior leaders through executive seminars, we deliver dependable work that stands
                  up to audit and operational scrutiny.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] rounded-sm overflow-hidden border border-[#E5E9EE] bg-[#0B1F3A]">
                <ResilientImage
                  src={HERO_MEDIA.imageUrl}
                  alt="Veteran consulting leadership team discussing federal readiness programs"
                  fallbackTitle="Veteran-Owned Leadership"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values & Principles */}
      <section className="bg-[#F3F5F7] py-16 lg:py-24 border-b border-[#E5E9EE]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-12">
            <p className="text-xs font-semibold text-[#004E92] uppercase tracking-wider">
              Operating Principles
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tracking-tight">
              Standards that guide every engagement
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LEADERSHIP_VALUES.map((val) => (
              <div
                key={val.index}
                className="bg-white border border-[#E5E9EE] rounded-sm p-6 sm:p-8 space-y-3"
              >
                <p className="font-mono text-xs font-semibold text-[#004E92] tabular-nums">
                  {val.index}. Core Standard
                </p>
                <h3 className="font-display text-xl font-bold text-[#0B1F3A]">{val.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Procurement & Contracting Readiness */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold text-[#004E92] uppercase tracking-wider">
                Contracting Profile
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tracking-tight">
                Ready for prime and subcontracting engagements
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Structured to integrate rapidly into federal task orders, state procurements, and
                prime contractor teaming agreements.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={triggerCapabilityStatementDownload}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#004E92] rounded transition-colors min-h-[42px] cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Capability Statement (PDF)
                </button>
                <button
                  type="button"
                  onClick={onOpenCapabilityPreview}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] bg-[#F3F5F7] hover:bg-[#E5E9EE] rounded transition-colors min-h-[42px] cursor-pointer"
                >
                  Preview Brief
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="border border-[#E5E9EE] rounded-sm overflow-hidden">
                <div className="bg-[#F3F5F7] px-5 py-3 border-b border-[#E5E9EE] flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#0B1F3A] uppercase tracking-wider">
                    Primary NAICS Classifications
                  </span>
                  <span className="text-xs text-slate-600">{COMPANY_INFO.designation}</span>
                </div>
                <div className="divide-y divide-[#E5E9EE]">
                  {COMPANY_INFO.naicsCodes.map((item) => (
                    <div
                      key={item.code}
                      className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-sm"
                    >
                      <span className="font-mono font-semibold text-[#004E92] tabular-nums shrink-0">
                        {item.code}
                      </span>
                      <span className="text-slate-700">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5 bg-[#F3F5F7] border border-[#E5E9EE] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#0B1F3A] uppercase tracking-wider">
                    Organizations We Serve
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {TARGET_SECTORS.join(" · ")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate("contact")}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#004E92] hover:text-[#0B1F3A] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Contact Our Team
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
