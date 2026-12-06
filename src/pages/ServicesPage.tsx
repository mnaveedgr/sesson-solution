import { ArrowRight, Check, Download } from "lucide-react";
import { ResilientImage } from "../components/ResilientImage";
import { SERVICE_PRACTICES } from "../data/consultingData";
import { PageRoute, ServicePracticeId } from "../types/site";
import { triggerCapabilityStatementDownload } from "../utils/capabilityPdf";

interface ServicesPageProps {
  activeFilter: "all" | ServicePracticeId;
  onChangeFilter: (filter: "all" | ServicePracticeId) => void;
  onRequestServiceConsultation: (serviceTitle: string) => void;
  onNavigate: (page: PageRoute) => void;
}

const FILTER_TABS: { id: "all" | ServicePracticeId; label: string }[] = [
  { id: "all", label: "All Practices" },
  { id: "military-training", label: "Military Training" },
  { id: "section-508", label: "Section 508 Compliance" },
  { id: "professional-seminars", label: "Seminars & Workforce" },
];

function SeminarCurriculumGraphic() {
  return (
    <div className="h-full min-h-[280px] bg-[#0B1F3A] text-white p-6 sm:p-8 flex flex-col justify-between border border-[#132F54] rounded-sm">
      <div className="space-y-2">
        <p className="font-mono text-xs text-[#C89B3C] tabular-nums">
          Executive Curriculum Architecture
        </p>
        <h3 className="font-display text-lg font-bold">
          Multi-Tier Workforce & Leadership Progression
        </h3>
      </div>

      <svg
        viewBox="0 0 420 190"
        className="w-full h-auto my-4"
        role="img"
        aria-label="Three-tier executive seminar progression from team alignment to organizational effectiveness"
      >
        <rect x="8" y="18" width="120" height="148" rx="2" fill="#132F54" stroke="#264B7A" strokeWidth="1" />
        <rect x="150" y="18" width="120" height="148" rx="2" fill="#132F54" stroke="#264B7A" strokeWidth="1" />
        <rect x="292" y="18" width="120" height="148" rx="2" fill="#004E92" stroke="#C89B3C" strokeWidth="1.5" />

        <line x1="22" y1="48" x2="114" y2="48" stroke="#C89B3C" strokeWidth="2" />
        <line x1="164" y1="48" x2="256" y2="48" stroke="#C89B3C" strokeWidth="2" />
        <line x1="306" y1="48" x2="398" y2="48" stroke="#C89B3C" strokeWidth="2" />

        <text x="22" y="38" fill="#C89B3C" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          TIER 01
        </text>
        <text x="22" y="72" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Communication
        </text>
        <text x="22" y="90" fill="#CBD5E1" fontSize="10" fontFamily="Public Sans, sans-serif">
          Briefing clarity &amp;
        </text>
        <text x="22" y="104" fill="#CBD5E1" fontSize="10" fontFamily="Public Sans, sans-serif">
          team alignment
        </text>

        <text x="164" y="38" fill="#C89B3C" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          TIER 02
        </text>
        <text x="164" y="72" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Workforce Ready
        </text>
        <text x="164" y="90" fill="#CBD5E1" fontSize="10" fontFamily="Public Sans, sans-serif">
          Cross-functional
        </text>
        <text x="164" y="104" fill="#CBD5E1" fontSize="10" fontFamily="Public Sans, sans-serif">
          role execution
        </text>

        <text x="306" y="38" fill="#C89B3C" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          TIER 03
        </text>
        <text x="306" y="72" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Effectiveness
        </text>
        <text x="306" y="90" fill="#E2E8F0" fontSize="10" fontFamily="Public Sans, sans-serif">
          Enterprise leadership
        </text>
        <text x="306" y="104" fill="#E2E8F0" fontSize="10" fontFamily="Public Sans, sans-serif">
          &amp; measurable ROI
        </text>

        <path d="M132 92 L146 92" stroke="#C89B3C" strokeWidth="1.5" />
        <path d="M274 92 L288 92" stroke="#C89B3C" strokeWidth="1.5" />
      </svg>

      <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
        <span>Onsite &amp; Virtual Cohorts</span>
        <span className="font-mono text-[#C89B3C]">Custom Agency Curricula</span>
      </div>
    </div>
  );
}

export function ServicesPage({
  activeFilter,
  onChangeFilter,
  onRequestServiceConsultation,
}: ServicesPageProps) {
  const visiblePractices =
    activeFilter === "all"
      ? SERVICE_PRACTICES
      : SERVICE_PRACTICES.filter((practice) => practice.id === activeFilter);

  return (
    <div>
      {/* Page Header & Practice Filter Bar */}
      <section className="bg-[#0B1F3A] text-white py-16 lg:py-20 border-b border-[#132F54]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-[#C89B3C] uppercase tracking-wider">
              Consulting Services
            </p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-tight leading-[1.12] text-balance">
              Targeted capabilities for defense readiness, digital accessibility, and executive
              development
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Every practice area is delivered by experienced practitioners who understand federal
              governance, military standards, and enterprise accountability.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter consulting practices"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#132F54] rounded border border-white/10"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => onChangeFilter(tab.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0 min-h-[38px] cursor-pointer ${
                    isSelected
                      ? "bg-white text-[#0B1F3A] font-semibold"
                      : "text-slate-200 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Practice Sections */}
      <div className="divide-y divide-[#E5E9EE]">
        {visiblePractices.map((practice, index) => {
          const isAlternateBg = index % 2 === 1;
          return (
            <section
              key={practice.id}
              id={practice.id}
              className={`${isAlternateBg ? "bg-[#F3F5F7]" : "bg-white"} py-16 lg:py-24`}
            >
              <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-12">
                {/* Practice Intro Split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                  <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-[#004E92] tabular-nums">
                        {practice.indexNumber}. Practice Area
                      </span>
                      <span aria-hidden="true" className="text-slate-400">
                        ·
                      </span>
                      <span className="text-slate-600">{practice.audience}</span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tracking-tight">
                      {practice.title}
                    </h2>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {practice.summary}
                    </p>

                    <ul className="space-y-2.5 pt-2">
                      {practice.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-2.5 text-sm text-[#0B1F3A]"
                        >
                          <Check
                            className="w-4 h-4 text-[#004E92] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onRequestServiceConsultation(practice.title)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#004E92] rounded transition-colors min-h-[42px] whitespace-nowrap cursor-pointer"
                      >
                        Request {practice.indexNumber === "02" ? "508 Audit" : "Consultation"}
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    {practice.imageUrl ? (
                      <div className="h-full min-h-[280px] sm:min-h-[340px] rounded-sm overflow-hidden border border-[#E5E9EE] bg-[#0B1F3A]">
                        <ResilientImage
                          src={practice.imageUrl}
                          alt={practice.imageAlt || practice.title}
                          fallbackTitle={practice.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <SeminarCurriculumGraphic />
                    )}
                  </div>
                </div>

                {/* Specific Service Offerings Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {practice.offerings.map((offering, idx) => (
                    <div
                      key={offering.title}
                      className={`${
                        isAlternateBg ? "bg-white" : "bg-[#F3F5F7]"
                      } border border-[#E5E9EE] rounded-sm p-6 flex flex-col justify-between space-y-4`}
                    >
                      <div className="space-y-2">
                        <p className="font-mono text-xs text-slate-500 tabular-nums">
                          {practice.indexNumber}.{idx + 1}
                        </p>
                        <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                          {offering.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {offering.description}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-[#E5E9EE]">
                        <p className="text-xs font-medium text-[#004E92]">
                          Deliverable: <span className="text-slate-700 font-normal">{offering.deliverable}</span>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom Procurement CTA */}
      <section className="bg-[#0B1F3A] text-white py-14">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="font-display text-xl sm:text-2xl font-bold">
              Need a tailored scope of work or task order proposal?
            </h2>
            <p className="text-sm text-slate-300">
              Download our capability statement or schedule a briefing directly with our leadership
              team.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={triggerCapabilityStatementDownload}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] bg-[#C89B3C] hover:bg-[#d8ab4c] rounded transition-colors min-h-[42px] whitespace-nowrap cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Capability Statement
            </button>
            <button
              type="button"
              onClick={() => onRequestServiceConsultation("Custom Scope / Task Order")}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white border border-white/25 hover:bg-white/10 rounded transition-colors min-h-[42px] whitespace-nowrap cursor-pointer"
            >
              Request Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
