import { useState, type ReactNode } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";
import Index from "./pages/Index";
import Pricing from "./pages/Pricing";
import PalmReading from "./pages/PalmReading";
import Numerology from "./pages/Numerology";
import BirthChart from "./pages/BirthChart";
import AskTheStars from "./pages/AskTheStars";
import NotFound from "./pages/NotFound";

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/pricing" element={<Pricing />} />
    <Route path="/palm-reading" element={<PalmReading />} />
    <Route path="/numerology" element={<Numerology />} />
    <Route path="/birth-chart" element={<BirthChart />} />
    <Route path="/ask-the-stars" element={<AskTheStars />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export const AppProviders = ({ children }: { children: ReactNode }) => {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        {children}
      </TooltipProvider>
    </QueryClientProvider>
  );
};

const App = () => (
  <AppProviders>
    <BrowserRouter>
      <ScrollToTop />
      <AppRoutes />
    </BrowserRouter>
  </AppProviders>
);

export default App;
