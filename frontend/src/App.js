import { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Lenis from "lenis";
import { Toaster } from "sonner";
import Nav from "@/components/storelens/Nav";
import Hero from "@/components/storelens/Hero";
import TrustBar from "@/components/storelens/TrustBar";
import Services from "@/components/storelens/Services";
import Work from "@/components/storelens/Work";
import Process from "@/components/storelens/Process";
import Story from "@/components/storelens/Story";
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
    <div className="grain" data-testid="digitalheroes-home">
      <Nav />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <Work />
        <Process />
        <Story />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <Toaster theme="dark" position="bottom-right" />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
