import { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { Toaster } from "sonner";
import { AuthProvider } from "@/context/AuthContext";
import AuthCallback from "@/pages/AuthCallback";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Nav from "@/components/storelens/Nav";
import Hero from "@/components/storelens/Hero";
import TrustBar from "@/components/storelens/TrustBar";
import ProblemSolution from "@/components/storelens/ProblemSolution";
import Features from "@/components/storelens/Features";
import Testimonial from "@/components/storelens/Testimonial";
import Pricing from "@/components/storelens/Pricing";
import FinalCTA from "@/components/storelens/FinalCTA";
import Footer from "@/components/storelens/Footer";

const Home = () => {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="grain" data-testid="storelens-home">
      <Nav />
      <main>
        <Hero />
        <TrustBar />
        <ProblemSolution />
        <Features />
        <Testimonial />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

function AppRouter() {
  const location = useLocation();
  // Check URL fragment for session_id synchronously during render (prevents race conditions)
  if (location.hash?.includes("session_id=")) {
    return <AuthCallback />;
  }
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

function App() {
  return (
    <div className="App">
      <Toaster theme="dark" position="bottom-right" />
      <BrowserRouter>
        <AuthProvider>
          <AppRouter />
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
