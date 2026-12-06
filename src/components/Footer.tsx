import { ArrowUpRight, Download } from "lucide-react";
import { COMPANY_INFO } from "../data/consultingData";
import { PageRoute } from "../types/site";
import { triggerCapabilityStatementDownload } from "../utils/capabilityPdf";

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenCapabilityPreview: () => void;
}

export function Footer({ onNavigate, onOpenCapabilityPreview }: FooterProps) {
  return (
    <footer className="bg-[#0B1F3A] text-white border-t border-[#132F54]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="font-display text-xl font-bold tracking-tight text-white">
              {COMPANY_INFO.legalName}
            </div>
            <p className="text-sm text-[#C89B3C] font-medium tracking-wide">
              {COMPANY_INFO.tagline}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              A Veteran-Owned Small Business delivering military training, Section 508 compliance,
              workforce readiness, and executive leadership seminars for government and enterprise
              missions.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={triggerCapabilityStatementDownload}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0B1F3A] bg-[#C89B3C] hover:bg-[#d8ab4c] rounded transition-colors cursor-pointer min-h-[40px] whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Download Capability Statement
              </button>
              <button
                type="button"
                onClick={onOpenCapabilityPreview}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-white underline underline-offset-4 cursor-pointer min-h-[40px] whitespace-nowrap"
              >
                View Brief
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-xs font-semibold text-slate-400 tracking-wider uppercase">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  { id: "home", label: "Home" },
                  { id: "about", label: "About Us" },
                  { id: "services", label: "Services" },
                  { id: "contact", label: "Contact" },
                ] as const
              ).map((item) => (
                <li key={item.id}>
                  <a
                    href={item.id === "home" ? "/" : `/${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Practices */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-xs font-semibold text-slate-400 tracking-wider uppercase">
              Practices
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("services");
                  }}
                  className="hover:text-white transition-colors"
                >
                  Military Training
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("services");
                  }}
                  className="hover:text-white transition-colors"
                >
                  Section 508 Compliance
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("services");
                  }}
                  className="hover:text-white transition-colors"
                >
                  Leadership Seminars
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("services");
                  }}
                  className="hover:text-white transition-colors"
                >
                  Workforce Readiness
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold text-slate-400 tracking-wider uppercase">
              Contracting & Inquiries
            </h2>
            <div className="space-y-2 text-sm text-slate-300">
              <p>{COMPANY_INFO.headquarters}</p>
              <p className="tabular-nums">
                <a href={`tel:${COMPANY_INFO.phone.replace(/\D/g, "")}`} className="hover:text-white">
                  {COMPANY_INFO.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white break-all">
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p className="pt-1 font-mono text-xs text-slate-400 tabular-nums">
                NAICS: 541611 · 611430 · 541612 · 541519
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.</p>
          <p>{COMPANY_INFO.designation}</p>
        </div>
      </div>
    </footer>
  );
}
