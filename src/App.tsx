import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Especialidades from "./pages/Especialidades.tsx";
import Agendar from "./pages/Agendar.tsx";
import NotFound from "./pages/NotFound.tsx";
import BlogIndex from "./pages/Blog.tsx";
import BlogPost from "./pages/BlogPost.tsx";
// FASE 2 — Descomentar cuando se configure Supabase Auth
// import AdminLogin from "./pages/admin/Login.tsx";
// import AdminLayout from "./pages/admin/AdminLayout.tsx";
// import AdminDashboard from "./pages/admin/Dashboard.tsx";
// import AdminMedicos from "./pages/admin/Medicos.tsx";
// import ProtectedRoute from "./components/admin/ProtectedRoute.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/especialidades" element={<Especialidades />} />
          <Route path="/agendar" element={<Agendar />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          {/* FASE 2 — Descomentar cuando se configure Supabase Auth */}
          {/* <Route path="/admin/login" element={<AdminLogin />} /> */}
          {/* FASE 2 — Descomentar cuando se configure Supabase Auth */}
          {/* <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
            <Route index element={<AdminDashboard />} />
            <Route path="medicos" element={<AdminMedicos />} />
          </Route> */}
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
