import { Suspense, lazy, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import HolidaySnow from "./components/HolidaySnow";
import { trackClicks } from "./lib/analytics";
// The homepage is loaded eagerly so the hero doesn't wait on a second chunk request.
import Index from "./pages/Index";

const CaseStudy1 = lazy(() => import("./pages/CaseStudy1"));
const CaseStudy2 = lazy(() => import("./pages/CaseStudy2"));
const CaseStudy3 = lazy(() => import("./pages/CaseStudy3"));
const CaseStudy4 = lazy(() => import("./pages/CaseStudy4"));
const CaseStudy5 = lazy(() => import("./pages/CaseStudy5"));
const CaseStudy6 = lazy(() => import("./pages/CaseStudy6"));
const CaseStudy6Abridged = lazy(() => import("./pages/CaseStudy6Abridged"));
const CaseStudy7 = lazy(() => import("./pages/CaseStudy7"));
const CaseStudy4Editor = import.meta.env.DEV
  ? lazy(() => import("./pages/CaseStudy4Editor"))
  : null;
const ChadMapped = lazy(() => import("./pages/ChadMapped"));
const ChadMappedEditor = import.meta.env.DEV
  ? lazy(() => import("./pages/ChadMappedEditor"))
  : null;
const DesignSystem = lazy(() => import("./pages/DesignSystem"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const RouteFallback = () => (
  <div className="min-h-screen bg-surface-primary flex items-center justify-center">
    <p className="text-text-secondary">Loading...</p>
  </div>
);

const ClickTracking = () => {
  useEffect(() => trackClicks("site_click"), []);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <ClickTracking />
        <HolidaySnow />
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/work/walmart-baby-registry" element={<CaseStudy1 />} />
            <Route path="/work/etsy-fulfillment-strategy" element={<CaseStudy2 />} />
            <Route path="/work/brightside-product-vision" element={<CaseStudy3 />} />
            <Route path="/work/how-i-lead" element={<CaseStudy4 />} />
            <Route path="/work/chad-mapped-ai-design-process" element={<CaseStudy5 />} />
            <Route path="/work/ai-native-design-team" element={<CaseStudy6 />} />
            <Route path="/work/ai-native-design-team-abridged" element={<CaseStudy6Abridged />} />
            <Route path="/work/leading-teams-and-agents" element={<CaseStudy7 />} />
            {/* Old case study URLs, kept so shared links still work (public/_redirects does this with a 301 when hosted). */}
            <Route path="/case-study-1" element={<Navigate to="/work/walmart-baby-registry" replace />} />
            <Route path="/case-study-2" element={<Navigate to="/work/etsy-fulfillment-strategy" replace />} />
            <Route path="/case-study-3" element={<Navigate to="/work/brightside-product-vision" replace />} />
            <Route path="/case-study-4" element={<Navigate to="/work/how-i-lead" replace />} />
            <Route path="/case-study-5" element={<Navigate to="/work/chad-mapped-ai-design-process" replace />} />
            {CaseStudy4Editor && (
              <Route path="/:caseStudySlug/edit" element={<CaseStudy4Editor />} />
            )}
            <Route path="/chad-mapped" element={<ChadMapped />} />
            {ChadMappedEditor && (
              <Route path="/chad-mapped/edit" element={<ChadMappedEditor />} />
            )}
            <Route path="/ds" element={<DesignSystem />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
