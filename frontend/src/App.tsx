import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Layout } from "@/components/Layout";
import Home from "@/pages/Home";
import Admin from "@/pages/Admin";
import { ROUTE_PATHS } from "@/lib/index";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

export default function App() {
  useEffect(() => {
    // Appliquer le mode sombre par défaut selon la philosophie du design
    document.documentElement.classList.add("dark");
    
    // Empêcher le défilement horizontal global
    document.body.style.overflowX = "hidden";
    
    return () => {
      document.body.style.overflowX = "auto";
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner 
          position="bottom-right" 
          expand={false} 
          richColors 
          closeButton
          theme="dark"
        />
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route 
                path={ROUTE_PATHS.HOME} 
                element={<Home />} 
              />
              <Route
               path="/home"
              element={<Home />} />
              <Route 
                path="/admin" 
                element={<Admin />} 
              />
              {/* Redirection vers l'accueil pour toutes les routes inconnues */}
              <Route 
                path="*" 
                element={<Home />} 
              />
            </Routes>
          </Layout>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
