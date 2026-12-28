import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { LanguageProvider, useTranslation } from './i18n';
import { ScrollToTop } from './components/common/ScrollToTop';
import { PublicNavbar } from './components/layout/PublicNavbar';
import { DeveloperCreditStrip } from './components/layout/DeveloperCreditStrip';
import { PublicFooter } from './components/layout/PublicFooter';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const OurWorkPage = lazy(() =>
  import('./pages/OurWorkPage').then((m) => ({ default: m.OurWorkPage }))
);
const MissionDetailPage = lazy(() =>
  import('./pages/MissionDetailPage').then((m) => ({ default: m.MissionDetailPage }))
);
const CampaignsPage = lazy(() =>
  import('./pages/CampaignsPage').then((m) => ({ default: m.CampaignsPage }))
);
const CampaignDetailPage = lazy(() =>
  import('./pages/CampaignDetailPage').then((m) => ({
    default: m.CampaignDetailPage,
  }))
);
const ImpactPage = lazy(() =>
  import('./pages/ImpactPage').then((m) => ({ default: m.ImpactPage }))
);
const StoriesPage = lazy(() =>
  import('./pages/StoriesPage').then((m) => ({ default: m.StoriesPage }))
);
const StoryDetailPage = lazy(() =>
  import('./pages/StoryDetailPage').then((m) => ({ default: m.StoryDetailPage }))
);
const GetInvolvedPage = lazy(() =>
  import('./pages/GetInvolvedPage').then((m) => ({ default: m.GetInvolvedPage }))
);
const VolunteerPage = lazy(() =>
  import('./pages/VolunteerPage').then((m) => ({ default: m.VolunteerPage }))
);
const PartnerPage = lazy(() =>
  import('./pages/PartnerPage').then((m) => ({ default: m.PartnerPage }))
);
const DonatePage = lazy(() =>
  import('./pages/DonatePage').then((m) => ({ default: m.DonatePage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const FaqPage = lazy(() =>
  import('./pages/FaqPage').then((m) => ({ default: m.FaqPage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/TermsPage').then((m) => ({ default: m.TermsPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteLoadingFallback() {
  const { t } = useTranslation();
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-[1220px] items-center justify-center px-5 py-20">
      <div className="flex items-center gap-3 rounded-full border border-[#0D6E6E]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#0D6E6E] shadow-xs">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#0D6E6E]" />
        <span>{t.common.loadingPage}</span>
      </div>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/our-work" element={<OurWorkPage />} />
            <Route path="/our-work/:missionId" element={<MissionDetailPage />} />
            <Route path="/campaigns" element={<CampaignsPage />} />
            <Route path="/campaigns/:campaignId" element={<CampaignDetailPage />} />
            <Route path="/impact" element={<ImpactPage />} />
            <Route path="/stories" element={<StoriesPage />} />
            <Route path="/stories/:storyId" element={<StoryDetailPage />} />
            <Route path="/get-involved" element={<GetInvolvedPage />} />
            <Route path="/volunteer" element={<VolunteerPage />} />
            <Route path="/partner" element={<PartnerPage />} />
            <Route path="/donate" element={<DonatePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

function AppShell() {
  const { t } = useTranslation();

  return (
    <BrowserRouter>
      <ScrollToTop />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-[#0D6E6E] focus:px-5 focus:py-2.5 focus:font-display focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
      >
        {t.common.skipToContent}
      </a>

      <div className="flex min-h-screen flex-col bg-[#FBFDFC] text-[#0D2622]">
        <PublicNavbar />

        <main id="main-content" className="flex-1">
          <AnimatedRoutes />
        </main>

        <DeveloperCreditStrip />

        <PublicFooter />
      </div>
    </BrowserRouter>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <AppShell />
      </MotionConfig>
    </LanguageProvider>
  );
}

export default App;
