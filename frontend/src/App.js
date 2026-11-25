import { useEffect } from "react";
import "lenis/dist/lenis.css";
import "@/styles/mgrd.css";
import "@/styles/scenes.css";
import { Toaster } from "@/components/ui/sonner";
import { initScroll, ScrollTrigger } from "@/lib/motion";
import { BMRCL_URL } from "@/lib/bmrcl";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import Scene01KRMarket from "@/components/scenes/Scene01KRMarket";
import Scene02Darshini from "@/components/scenes/Scene02Darshini";
import Scene03CubbonPark from "@/components/scenes/Scene03CubbonPark";
import Scene04ChurchStreet from "@/components/scenes/Scene04ChurchStreet";
import Scene05MGRoad from "@/components/scenes/Scene05MGRoad";

function App() {
  useEffect(() => {
    const stop = initScroll();
    // ?guides shows centre-line alignment guides for the Scene 4 → 5 match-cut and the print match.
    if (new URLSearchParams(window.location.search).has("guides")) document.body.classList.add("guides");
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    if (document.fonts) document.fonts.ready.then(refresh);
    return () => {
      stop();
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Scene01KRMarket />
        <Scene02Darshini />
        <Scene03CubbonPark />
        <Scene04ChurchStreet />
        <Scene05MGRoad />
      </main>
      <footer className="foot" data-testid="site-footer">
        <span className="foot-mark">MGRD</span>
        <p>
          Named after MG Road, Bengaluru. <span className="kn">ಎಂ.ಜಿ ರಸ್ತೆ</span>
        </p>
        <p className="foot-small">
          Not affiliated with BMRCL. Train times shown are timetable estimates unless marked Live.{" "}
          <a href={BMRCL_URL} target="_blank" rel="noopener noreferrer" data-testid="footer-bmrcl-link">
            Official BMRCL site
          </a>
        </p>
      </footer>
      <Toaster position="bottom-center" />
    </div>
  );
}

export default App;
