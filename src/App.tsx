import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import WelcomePage from "./pages/WelcomePage";
import LessonsPage from "./pages/LessonsPage";
import TrainingPage from "./pages/TrainingPage";
import TrainingExercisePage from "./pages/TrainingExercisePage";
import LessonPage from "./pages/LessonPage";
import QuizPage from "./pages/QuizPage";
import NotFound from "./pages/NotFound";
import OnboardingDialog from "./components/OnboardingDialog";
import SiteHeader from "./components/SiteHeader";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import TabBar from "./components/TabBar";
import PronunciationPage from "./pages/PronunciationPage";
import { useUserProfile } from "./hooks/useUserProfile";

// Base path from the build environment (/arabi-lingo-ai/ on GitHub Pages)
const basename = import.meta.env.BASE_URL || "/";

/** Each page fades in and rises a few pixels when the route changes */
const PageRoutes = () => {
  const location = useLocation();
  return (
    <div key={location.pathname} className="animate-page">
      <Routes location={location}>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/lessons" element={<LessonsPage />} />
        <Route path="/training" element={<TrainingPage />} />
        <Route path="/training/:paragraphId" element={<TrainingExercisePage />} />
        <Route path="/lesson/:lessonId" element={<LessonPage />} />
        <Route path="/quiz/:lessonId" element={<QuizPage />} />
        <Route path="/pronunciation" element={<PronunciationPage />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

const AppContent = () => {
  const { profile, isLoaded, saveProfile } = useUserProfile();

  if (!isLoaded) return null;

  return (
    <BrowserRouter basename={basename}>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">
          <PageRoutes />
        </main>
        <div className="pb-28 lg:pb-0">
          <Footer />
        </div>
        <TabBar />
      </div>
      {!profile && <OnboardingDialog onComplete={saveProfile} />}
    </BrowserRouter>
  );
};

const App = () => (
  <TooltipProvider>
    <Sonner position="top-center" dir="rtl" theme="light" />
    <AppContent />
  </TooltipProvider>
);

export default App;
