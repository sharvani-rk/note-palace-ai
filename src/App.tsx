import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Dashboard from "./pages/Dashboard";
import Learn from "./pages/Learn";
import Create from "./pages/Create";
import StickyNotes from "./pages/StickyNotes";
import Todos from "./pages/Todos";
import UploadPdfs from "./pages/UploadPdfs";
import ImageGenerator from "./pages/ImageGenerator";
import LockedModules from "./pages/LockedModules";
import { ImageUpdate, VideoNotes } from "./pages/Placeholders";
import { Downloadable, Shareable } from "./pages/SharedDownload";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen bg-background flex items-center justify-center"><div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" /></div>;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const P = ({ children }: { children: React.ReactNode }) => <ProtectedRoute>{children}</ProtectedRoute>;

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/dashboard" element={<P><Dashboard /></P>} />
            <Route path="/learn" element={<P><Learn /></P>} />
            <Route path="/create" element={<P><Create /></P>} />
            <Route path="/locked" element={<P><LockedModules /></P>} />
            <Route path="/downloads" element={<P><Downloadable /></P>} />
            <Route path="/shared" element={<P><Shareable /></P>} />
            <Route path="/image-update" element={<P><ImageUpdate /></P>} />
            <Route path="/image-gen" element={<P><ImageGenerator /></P>} />
            <Route path="/sticky" element={<P><StickyNotes /></P>} />
            <Route path="/todos" element={<P><Todos /></P>} />
            <Route path="/pdfs" element={<P><UploadPdfs /></P>} />
            <Route path="/video-notes" element={<P><VideoNotes /></P>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
