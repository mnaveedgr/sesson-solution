import { useCallback, useEffect, useState } from "react";
import { CapabilityStatementModal } from "./components/CapabilityStatementModal";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { PAGE_SEO } from "./data/consultingData";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { PageRoute, ServicePracticeId } from "./types/site";

function resolveRouteFromPathname(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, "").toLowerCase();
  if (clean === "/about") return "about";
  if (clean === "/services") return "services";
  if (clean === "/contact") return "contact";
  return "home";
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    resolveRouteFromPathname(window.location.pathname)
  );
  const [serviceFilter, setServiceFilter] = useState<"all" | ServicePracticeId>("all");
  const [selectedConsultationService, setSelectedConsultationService] = useState<string>("");
  const [capabilityModalOpen, setCapabilityModalOpen] = useState(false);

  const navigateTo = useCallback(
    (page: PageRoute, practiceFilter?: ServicePracticeId) => {
      if (practiceFilter) {
        setServiceFilter(practiceFilter);
      } else if (page === "services" && currentPage !== "services") {
        setServiceFilter("all");
      }

      setCurrentPage(page);
      const nextPath = PAGE_SEO[page].path;
      if (window.location.pathname !== nextPath) {
        window.history.pushState({ page }, "", nextPath);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [currentPage]
  );

  const handleRequestServiceConsultation = useCallback(
    (serviceTitle: string) => {
      setSelectedConsultationService(serviceTitle);
      navigateTo("contact");
    },
    [navigateTo]
  );

  // Sync browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(resolveRouteFromPathname(window.location.pathname));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Synchronize per-page SEO title and meta description
  useEffect(() => {
    const meta = PAGE_SEO[currentPage];
    document.title = meta.title;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute("content", meta.description);
    }

    const ogTitleTag = document.querySelector('meta[property="og:title"]');
    if (ogTitleTag) {
      ogTitleTag.setAttribute("content", meta.title);
    }

    const ogDescTag = document.querySelector('meta[property="og:description"]');
    if (ogDescTag) {
      ogDescTag.setAttribute("content", meta.description);
    }
  }, [currentPage]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1F3A]">
      <Navbar currentPage={currentPage} onNavigate={(page) => navigateTo(page)} />

      <main className="flex-1">
        {currentPage === "home" && (
          <HomePage
            onNavigate={navigateTo}
            onOpenCapabilityPreview={() => setCapabilityModalOpen(true)}
          />
        )}
        {currentPage === "about" && (
          <AboutPage
            onNavigate={(page) => navigateTo(page)}
            onOpenCapabilityPreview={() => setCapabilityModalOpen(true)}
          />
        )}
        {currentPage === "services" && (
          <ServicesPage
            activeFilter={serviceFilter}
            onChangeFilter={setServiceFilter}
            onRequestServiceConsultation={handleRequestServiceConsultation}
            onNavigate={(page) => navigateTo(page)}
          />
        )}
        {currentPage === "contact" && (
          <ContactPage
            initialServiceArea={selectedConsultationService}
            onOpenCapabilityPreview={() => setCapabilityModalOpen(true)}
          />
        )}
      </main>

      <Footer
        onNavigate={(page) => navigateTo(page)}
        onOpenCapabilityPreview={() => setCapabilityModalOpen(true)}
      />

      <CapabilityStatementModal
        isOpen={capabilityModalOpen}
        onClose={() => setCapabilityModalOpen(false)}
        onRequestConsultation={() => navigateTo("contact")}
      />
    </div>
  );
}
