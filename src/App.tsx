import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Footer } from "@/components/ui/footer";
import CookieConsent from "@/components/ui/cookie-consent";
import HomePage from "./pages/HomePage";
import ForPetOwners from "./pages/ForPetOwners";
import ForVeterinarians from "./pages/ForVeterinarians";
import HowItWorks from "./pages/HowItWorks";
import Pricing from "./pages/Pricing";
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";
import BookConsultation from "./pages/BookConsultation";
import VideoConsultation from "./pages/VideoConsultation";
import ChatConsultation from "./pages/ChatConsultation";
import PhoneConsultation from "./pages/PhoneConsultation";
import ConsultationConfirmation from "./pages/ConsultationConfirmation";
import ServicesComparison from "./pages/ServicesComparison";
import JoinUs from "./pages/JoinUs";
import GetStarted from "./pages/GetStarted";
import ComingSoon from "./pages/ComingSoon";
import ApplyVeterinarian from "./pages/ApplyVeterinarian";
import ScheduleInfoCall from "./pages/ScheduleInfoCall";
import AllArticles from "./pages/AllArticles";
import DogCareTips from "./pages/DogCareTips";
import StartYourJourney from "./pages/StartYourJourney";
import ScheduleCall from "./pages/ScheduleCall";
import LearnMoreAboutUs from "./pages/LearnMoreAboutUs";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";
import RefundPolicy from "./pages/RefundPolicy";
import VeterinaryLicense from "./pages/VeterinaryLicense";
import MedicalDisclaimer from "./pages/MedicalDisclaimer";
import NotFound from "./pages/NotFound";
import ArticleDetail from "./pages/ArticleDetail";
import Checkout from "./pages/Checkout";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/for-pet-owners" element={<ForPetOwners />} />
              <Route path="/for-vets" element={<ForVeterinarians />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/book-consultation" element={<BookConsultation />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/video-consultation" element={<VideoConsultation />} />
              <Route path="/chat-consultation" element={<ChatConsultation />} />
              <Route path="/phone-consultation" element={<PhoneConsultation />} />
              <Route path="/consultation-confirmation" element={<ConsultationConfirmation />} />
              <Route path="/services-comparison" element={<ServicesComparison />} />
              <Route path="/join-us" element={<JoinUs />} />
              <Route path="/get-started" element={<GetStarted />} />
              <Route path="/coming-soon" element={<ComingSoon />} />
              <Route path="/apply-veterinarian" element={<ApplyVeterinarian />} />
              <Route path="/schedule-info-call" element={<ScheduleInfoCall />} />
              <Route path="/articles" element={<AllArticles />} />
              <Route path="/article/:slug" element={<ArticleDetail />} />
              <Route path="/dog-care-tips" element={<DogCareTips />} />
              <Route path="/start-your-journey" element={<StartYourJourney />} />
              <Route path="/schedule-call" element={<ScheduleCall />} />
              <Route path="/learn-more-about-us" element={<LearnMoreAboutUs />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-and-conditions" element={<TermsConditions />} />
              <Route path="/refund-policy" element={<RefundPolicy />} />
              <Route path="/veterinary-license" element={<VeterinaryLicense />} />
              <Route path="/medical-disclaimer" element={<MedicalDisclaimer />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          <Footer />
          <CookieConsent />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
