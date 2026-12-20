import { useEffect } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import CustomCursor from "./components/CustomCursor";
import "./components/CustomCursor.css";
import Masthead from "./components/Masthead";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Profile from "./components/Profile";
import Capabilities from "./components/Capabilities";
import Work from "./components/Work";
import Trajectory from "./components/Trajectory";
import Proof from "./components/Proof";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { smoothScrollTo } from "./utils/scroll";

export default function App() {
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented) return;
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || href === "#") return;
      const el = document.querySelector(href);
      if (!el) return;
      e.preventDefault();
      const top = el.getBoundingClientRect().top + window.scrollY - 84;
      smoothScrollTo(top);
      history.pushState(null, "", href);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div className="bg-[#F5F1EC] text-[#141414] min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-[#141414] focus:text-[#F5F1EC] focus:px-4 focus:py-3 focus:text-sm">
        Skip to content
      </a>
      <Masthead />
      <main id="main">
        <Hero />
        <Marquee />
        <Profile />
        <Capabilities />
        <Work />
        <Trajectory />
        <Proof />
        <Contact />
      </main>
      <Footer />
      <SpeedInsights />
      <CustomCursor />
    </div>
  );
}
