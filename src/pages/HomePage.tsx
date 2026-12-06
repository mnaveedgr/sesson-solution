import { ArrowRight, Download, FileText } from "lucide-react";
import { ResilientImage } from "../components/ResilientImage";
import {
  COMPANY_INFO,
  HERO_MEDIA,
  IMPACT_METRICS,
  SERVICE_PRACTICES,
  TARGET_SECTORS,
} from "../data/consultingData";
import { PageRoute, ServicePracticeId } from "../types/site";
import { triggerCapabilityStatementDownload } from "../utils/capabilityPdf";

interface HomePageProps {
  onNavigate: (page: PageRoute, practiceFilter?: ServicePracticeId) => void;
  onOpenCapabilityPreview: () => void;
}

export function HomePage({ onNavigate, onOpenCapabilityPreview }: HomePageProps) {
  return (
    <div>
      {/* 1. Hero Section: Authoritative 2-column architectural split */}
      <section className="bg-white border-b border-[#E5E9EE]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#004E92] tracking-wide">
                <span>{COMPANY_INFO.designation}</span>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span className="text-slate-600">{COMPANY_INFO.tagline}</span>
              </div>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight text-[#0B1F3A] leading-[1.1] text-balance">
                Mission-Ready Training and Compliance Solutions
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Sesson Strategic Solutions LLC partners with federal agencies, Department of Defense
                commands, prime contractors, and enterprise organizations to deliver operational
                readiness, Section 508 accessibility compliance, and executive leadership
                development.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate("contact")}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#004E92] rounded transition-colors duration-150 min-h-[44px] whitespace-nowrap cursor-pointer"
                >
                  Request Consultation
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate("services")}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1F3A] bg-[#F3F5F7] hover:bg-[#E5E9EE] rounded transition-colors duration-150 min-h-[44px] whitespace-nowrap cursor-pointer"
                >
                  Explore Capabilities
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] rounded-sm overflow-hidden border border-[#E5E9EE] bg-[#0B1F3A]">
                <ResilientImage
                  src={HERO_MEDIA.imageUrl}
                  alt={HERO_MEDIA.imageAlt}
                  fallbackTitle="Strategic Advisory & Readiness"
                  className="w-full h-full object-cover object-center lg:h-full"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/35 via-transparent to-transparent pointer-events-none"
                />
              </div>
            </div>
          </div>

          {/* Full-Width Sector Alignment & Proof Bar below Hero Split */}
          <div className="mt-12 pt-8 border-t border-[#E5E9EE]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider shrink-0">
                Trusted Across Public & Enterprise Sectors
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-slate-700 font-medium">
                {TARGET_SECTORS.map((sector, idx) => (
                  <span key={sector} className="inline-flex items-center gap-3">
                    <span>{sector}</span>
                    {idx < TARGET_SECTORS.length - 1 && (
                      <span aria-hidden="true" className="text-[#C89B3C] font-bold">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Capabilities Overview: Asymmetric Bento Hierarchy */}
      <section className="bg-[#F3F5F7] py-16 lg:py-24 border-b border-[#E5E9EE]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#004E92] uppercase tracking-wider">
                Core Consulting Practices
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1F3A] text-balance">
                Disciplined execution across readiness, accessibility, and leadership
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("services")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#004E92] hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Full Service Portfolio
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Marquee Card 01: Military Training (7 cols) */}
            <article className="lg:col-span-7 bg-white border border-[#E5E9EE] rounded-sm overflow-hidden flex flex-col justify-between">
              <div className="grid grid-cols-1 md:grid-cols-12 h-full">
                <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <p className="font-mono text-xs font-semibold text-[#004E92] tabular-nums">
                      01. Practice Area
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B1F3A]">
                      {SERVICE_PRACTICES[0].title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {SERVICE_PRACTICES[0].summary}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="pt-4 border-t border-[#E5E9EE] flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-700 font-medium">
                      {SERVICE_PRACTICES[0].offerings.map((o, i) => (
                        <span key={o.title} className="inline-flex items-center gap-3">
                          <span>{o.title}</span>
                          {i < SERVICE_PRACTICES[0].offerings.length - 1 && (
                            <span aria-hidden="true" className="text-slate-300">
                              /
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigate("services", "military-training")}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#004E92] transition-colors cursor-pointer"
                    >
                      Explore Military Training
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="md:col-span-5 min-h-[220px] bg-[#0B1F3A]">
                  <ResilientImage
                    src={SERVICE_PRACTICES[0].imageUrl || ""}
                    alt={SERVICE_PRACTICES[0].imageAlt || "Military Training"}
                    fallbackTitle="Military Training & Readiness"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </article>

            {/* Card 02: Section 508 Compliance (5 cols) */}
            <article className="lg:col-span-5 bg-white border border-[#E5E9EE] rounded-sm p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="font-mono text-xs font-semibold text-[#004E92] tabular-nums">
                  02. Practice Area
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B1F3A]">
                  {SERVICE_PRACTICES[1].title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {SERVICE_PRACTICES[1].summary}
                </p>
              </div>

              <div className="space-y-4">
                <ul className="space-y-2 pt-4 border-t border-[#E5E9EE] text-sm text-slate-700">
                  {SERVICE_PRACTICES[1].offerings.map((o) => (
                    <li key={o.title} className="flex items-baseline justify-between gap-4">
                      <span className="font-medium text-[#0B1F3A]">{o.title}</span>
                      <span className="text-xs text-slate-500 text-right hidden sm:inline">
                        WCAG 2.1 AA
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onNavigate("services", "section-508")}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#004E92] transition-colors cursor-pointer"
                >
                  Explore Section 508 Services
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Full-Width Band 03: Professional Seminars & Workforce Development */}
            <article className="lg:col-span-12 bg-[#0B1F3A] text-white rounded-sm p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-3">
                  <p className="font-mono text-xs font-semibold text-[#C89B3C] tabular-nums">
                    03. Practice Area
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {SERVICE_PRACTICES[2].title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                    {SERVICE_PRACTICES[2].summary}
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-5">
                  <div className="flex flex-wrap lg:justify-end gap-x-3 gap-y-1.5 text-xs text-slate-200">
                    {SERVICE_PRACTICES[2].offerings.map((o, idx) => (
                      <span key={o.title} className="inline-flex items-center gap-3">
                        <span>{o.title}</span>
                        {idx < SERVICE_PRACTICES[2].offerings.length - 1 && (
                          <span aria-hidden="true" className="text-[#C89B3C]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate("services", "professional-seminars")}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] bg-[#C89B3C] hover:bg-[#d8ab4c] rounded transition-colors min-h-[42px] whitespace-nowrap cursor-pointer"
                  >
                    Explore Executive Seminars
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Proof of Impact: Quantitative Outcomes */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#E5E9EE]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-12">
            <p className="text-xs font-semibold text-[#004E92] uppercase tracking-wider">
              Operational Accountability
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
              Measurable readiness and verified compliance
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {IMPACT_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="pt-6 border-t-2 border-[#0B1F3A] space-y-2"
              >
                <div className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A] tabular-nums">
                  {metric.value}
                </div>
                <h3 className="text-sm font-semibold text-[#004E92]">{metric.label}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{metric.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Capability Statement Download & Contracting Readiness Section */}
      <section className="bg-[#F3F5F7] py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#E5E9EE] rounded-sm p-8 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <p className="text-xs font-semibold text-[#004E92] uppercase tracking-wider">
                  Procurement & Contracting Officers
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tracking-tight">
                  Download Our Federal Capability Statement
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  Review our NAICS classifications, Veteran-Owned Small Business credentials, past
                  performance benchmarks, and core competencies in a concise one-page executive
                  briefing sheet.
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-slate-600 tabular-nums">
                  <span>NAICS 541611</span>
                  <span aria-hidden="true">·</span>
                  <span>611430</span>
                  <span aria-hidden="true">·</span>
                  <span>541612</span>
                  <span aria-hidden="true">·</span>
                  <span>541519</span>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                <button
                  type="button"
                  onClick={triggerCapabilityStatementDownload}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#004E92] rounded transition-colors min-h-[44px] whitespace-nowrap cursor-pointer w-full sm:w-auto lg:w-full"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Download Capability Statement (PDF)
                </button>
                <button
                  type="button"
                  onClick={onOpenCapabilityPreview}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B1F3A] bg-[#F3F5F7] hover:bg-[#E5E9EE] border border-[#E5E9EE] rounded transition-colors min-h-[44px] whitespace-nowrap cursor-pointer w-full sm:w-auto lg:w-full"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  Preview Executive Brief
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
