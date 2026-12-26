import { PersonalInfoSection } from "../components/FormSections/PersonalInfoSection";
import { AboutMeSection } from "../components/FormSections/AboutMeSection";
import { SocialsSection } from "../components/FormSections/SocialsSection";
import { SkillsSection } from "../components/FormSections/SkillsSection";
import { ProjectsSection } from "../components/FormSections/ProjectsSection";
import { WorkExperienceSection } from "../components/FormSections/WorkExperienceSection";
import { EducationSection } from "../components/FormSections/EducationSection";
import { LanguagesSection } from "../components/FormSections/LanguagesSection";
import { CertificatesSection } from "../components/FormSections/CertificatesSection";
import { CVPreview } from "../components/CVPreview/CVPreview";
import { TemplateSelector } from "../components/TemplateSelector";
import { DownloadButton } from "../components/DownloadButton";
import { ExportButton } from "../components/ExportImport/ExportImportButton";
import { AnalyticsDashboard } from "../components/Analytics/AnalyticsDashboard";
import { SkipToContent } from "../components/Accessibility/SkipToContent";
import { ThemeToggle } from "../components/Accessibility/ThemeToggle";
import { Toaster } from "../components/UI/Toaster";
import { useToast } from "../hooks/useToast";

import { useFormData } from "../hooks/useFormData";
import { RotateCcw, Heart, Github, Menu, X, Edit3, Eye } from "lucide-react";
import { useState } from "react";

export const Home = () => {
  const { resetData } = useFormData();
  const { toasts, removeToast, showSuccess, showError } = useToast();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"form" | "preview">("form");

  const handleReset = () => {
    if (confirm("Barcha ma'lumotlar o'chiriladi. Davom etasizmi?")) {
      resetData();
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleViewMode = () => {
    setViewMode(viewMode === "form" ? "preview" : "form");
  };

  return (
    <div className="min-h-screen bg-stone-100 dark:bg-gray-900">
      <SkipToContent />
      <Toaster toasts={toasts} removeToast={removeToast} />

      {/* Header */}
      <header
        className="bg-white border-b border-gray-200 dark:bg-gray-800 dark:border-gray-700"
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <img
                src="/logo.svg"
                alt="MyCVBuilder logo"
                className="w-10 h-10"
                width="40"
                height="40"
              />
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  MyCVBuilder
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  CV yaratish va PDF yuklash
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav
              className="hidden lg:flex items-center gap-2"
              role="navigation"
              aria-label="Asosiy navigatsiya"
            >
              <ThemeToggle />
              <button
                onClick={toggleViewMode}
                className="btn-secondary flex items-center gap-1 px-3 py-2 text-sm"
                aria-label={
                  viewMode === "form" ? "Preview ko'rish" : "Formaga qaytish"
                }
              >
                {viewMode === "form" ? (
                  <>
                    <Eye className="w-4 h-4" />
                    <span className="hidden xl:inline">Preview</span>
                  </>
                ) : (
                  <>
                    <Edit3 className="w-4 h-4" />
                    <span className="hidden xl:inline">Forma</span>
                  </>
                )}
              </button>
              <button
                onClick={handleReset}
                className="btn-secondary flex items-center gap-1 px-3 py-2 text-sm"
                aria-label="Barcha ma'lumotlarni tozalash"
              >
                <RotateCcw className="w-4 h-4" />
                <span className="hidden xl:inline">Tozalash</span>
              </button>
              <ExportButton onSuccess={showSuccess} onError={showError} />
              <AnalyticsDashboard />
              <DownloadButton />
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
              aria-label="Menyuni ochish"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-900 dark:text-white" />
              ) : (
                <Menu className="w-6 h-6 text-gray-900 dark:text-white" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <nav
              className="lg:hidden py-4 border-t border-gray-200 dark:border-gray-700"
              role="navigation"
              aria-label="Mobil navigatsiya"
            >
              <div className="flex flex-col gap-3">
                <ThemeToggle />
                <button
                  onClick={toggleViewMode}
                  className="btn-secondary flex items-center gap-2 justify-center"
                  aria-label={
                    viewMode === "form" ? "Preview ko'rish" : "Formaga qaytish"
                  }
                >
                  {viewMode === "form" ? (
                    <>
                      <Eye className="w-4 h-4" />
                      Preview
                    </>
                  ) : (
                    <>
                      <Edit3 className="w-4 h-4" />
                      Forma
                    </>
                  )}
                </button>
                <button
                  onClick={handleReset}
                  className="btn-secondary flex items-center gap-2 justify-center"
                  aria-label="Barcha ma'lumotlarni tozalash"
                >
                  <RotateCcw className="w-4 h-4" />
                  Tozalash
                </button>
                <ExportButton onSuccess={showSuccess} onError={showError} />
                <AnalyticsDashboard />
                <DownloadButton />
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Intro */}
      {viewMode === "form" && (
        <section className="bg-blue-800 text-white dark:bg-blue-950" aria-labelledby="intro-title">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 grid items-center gap-10 md:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <h2 id="intro-title" className="text-3xl sm:text-5xl font-bold leading-[1.08] tracking-tight">
                CV'ingizni to'ldiring, PDF qilib yuklab oling
              </h2>
              <p className="mt-4 text-base sm:text-lg text-blue-100">
                Ro'yxatdan o'tish shart emas. Yozganingiz brauzeringizda saqlanadi va tanlangan shablonda darhol ko'rinadi.
              </p>
              <ol className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium">
                {["Ma'lumot kiriting", "6 ta shablondan birini tanlang", "PDF yuklab oling"].map((step, i) => (
                  <li key={step} className="flex items-center gap-2">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-amber-300 text-blue-950 font-bold">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            {/* A sheet of the finished document */}
            <div className="hidden md:block w-48 lg:w-56 aspect-[1/1.414] rotate-3 rounded-sm bg-white p-4 shadow-2xl" aria-hidden="true">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-200" />
                <div className="space-y-1.5">
                  <div className="h-2.5 w-24 rounded bg-gray-800" />
                  <div className="h-1.5 w-16 rounded bg-blue-600" />
                </div>
              </div>
              {[3, 4, 3].map((lines, block) => (
                <div key={block} className="mt-4 space-y-1.5">
                  <div className="h-2 w-14 rounded bg-blue-800" />
                  {Array.from({ length: lines }, (_, line) => (
                    <div key={line} className="h-1.5 rounded bg-gray-200" style={{ width: `${100 - line * 12}%` }} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <main
        id="main-content"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
        role="main"
        tabIndex={-1}
      >
        {viewMode === "form" ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Panel - Form */}
            <div className="space-y-6">
              <PersonalInfoSection />
              <AboutMeSection />
              <SocialsSection />
              <SkillsSection />
              <ProjectsSection />
              <WorkExperienceSection />
              <EducationSection />
              <LanguagesSection />
              <CertificatesSection />
            </div>

            {/* Right Panel - Preview */}
            <div className="space-y-6">
              <TemplateSelector />
              <CVPreview />
            </div>
          </div>
        ) : (
          /* Full Screen Preview */
          <div className="space-y-6">
            <div className="flex flex-col gap-4 items-center">
              <div className="card p-4 w-full flex flex-col gap-2 items-center">
                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">
                  CV Preview
                </h2>

                <p className="text-gray-600 dark:text-gray-400">
                  To'liq ko'rinishda CV'ingizni ko'ring
                </p>
              </div>

              <TemplateSelector />
            </div>

            <div className="w-full">
              <CVPreview />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer
        className="bg-white border-t border-gray-200 dark:bg-gray-800 dark:border-gray-700 mt-12"
        role="contentinfo"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <img
                src="/logo.svg"
                alt="MyCVBuilder logo"
                className="w-6 h-6 sm:w-8 sm:h-8"
                width="32"
                height="32"
              />
              <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
                MyCVBuilder
              </h3>
            </div>

            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4">
              CV yaratish va PDF yuklash uchun oddiy vosita
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-4">
              <span>Barcha ma'lumotlar brauzeringizda saqlanadi</span>
              <span className="hidden sm:inline" aria-hidden="true">
                •
              </span>
              <span>Real-time preview</span>
              <span className="hidden sm:inline" aria-hidden="true">
                •
              </span>
              <span>PDF export</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm">
              <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                <span>Dasturchi:</span>
                <a
                  href="https://t.me/Musayev_Doniyor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary-600 dark:text-primary-400"
                >
                  Musayev Doniyor
                </a>
              </div>
              <span
                className="hidden sm:inline text-gray-300 dark:text-gray-600"
                aria-hidden="true"
              >
                |
              </span>
              <a
                href="https://github.com/MusayevDoniyor"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors"
                aria-label="GitHub sahifasini ochish"
              >
                <Github className="w-3 h-3 sm:w-4 sm:h-4" />
                GitHub
              </a>
              <span
                className="hidden sm:inline text-gray-300 dark:text-gray-600"
                aria-hidden="true"
              >
                |
              </span>
              <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                <span>Made with</span>
                <Heart
                  className="w-3 h-3 sm:w-4 sm:h-4 text-red-500 fill-current"
                  aria-hidden="true"
                />
                <span>in Uzbekistan</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
