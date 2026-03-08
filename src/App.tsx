/**
 * DIRT @ Purdue – One-page scroll-driven site.
 * Sections: Hero → ScrollTransition (car into garage) → GarageAbout → TeamCulture → JoinCTA.
 * GSAP ScrollTrigger is used in ScrollTransition; Framer Motion elsewhere.
 */
import { useRef } from "react";
import Hero from "./components/Hero";
import ScrollTransition from "./components/ScrollTransition";
import GarageAbout from "./components/GarageAbout";
import TeamCulture from "./components/TeamCulture";
import JoinCTA from "./components/JoinCTA";
import CarPlaceholder from "./components/CarPlaceholder";

function App() {
  const carRef = useRef<HTMLDivElement>(null);
  const garageSectionRef = useRef<HTMLElement>(null);
  const introEndRef = useRef<HTMLDivElement>(null);

  return (
    <main className="bg-[#0a0a0a] text-white">
      {/* Fixed car layer – animated by ScrollTransition */}
      <div className="fixed left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none" aria-hidden>
        <CarPlaceholder innerRef={carRef} />
      </div>
      <Hero />
      <ScrollTransition carRef={carRef} introEndRef={introEndRef} />
      <GarageAbout ref={garageSectionRef} />
      {/* Intro ends when this element enters view; car hides after this */}
      <div ref={introEndRef}>
        <TeamCulture />
      </div>
      <JoinCTA />
    </main>
  );
}

export default App;
