/**
 * ScrollTransition – Scroll-driven section: car "drives" into garage as user scrolls.
 * Uses GSAP ScrollTrigger; car is a fixed layer from App (carRef).
 * When introEndRef enters view, car fades out.
 * Includes team timeline.
 */
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TIMELINE_EVENTS = [
  { year: "2022", title: "Team founded", desc: "DIRT @ Purdue kicks off." },
  { year: "2023", title: "First build", desc: "Design and fabrication begins." },
  { year: "2024", title: "Car rollout", desc: "First competition-ready rally car." },
  { year: "2025", title: "Racing season", desc: "Track testing and competition." },
];

interface ScrollTransitionProps {
  carRef: React.RefObject<HTMLDivElement | null>;
  introEndRef: React.RefObject<HTMLDivElement | null>;
}

export default function ScrollTransition({ carRef, introEndRef }: ScrollTransitionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const car = carRef.current;
    const section = sectionRef.current;
    const introEnd = introEndRef.current;
    if (!car || !section) return;

    const ctx = gsap.context(() => {
      // As user scrolls through this section, drive car "into" garage: scale down and move slightly
      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      })
        .fromTo(
          car,
          { scale: 1, y: 0 },
          { scale: 0.75, y: 80, ease: "none" },
          0
        );

      // When intro end element enters view, fade out the car
      if (introEnd) {
        gsap.to(car, {
          opacity: 0,
          duration: 0.6,
          scrollTrigger: {
            trigger: introEnd,
            start: "top 155%",
            end: "top 125%",
            scrub: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [carRef, introEndRef]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100vh] w-full"
      aria-hidden
    >
      {/* Team timeline – scrolls behind the car */}
      <div className="h-[100vh] w-full bg-[#0a0a0a] flex flex-col items-center justify-center pt-24 pb-20">
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-[1fr_minmax(180px,280px)_1fr] gap-x-6 md:gap-x-8 gap-y-14 md:gap-y-20">
            {TIMELINE_EVENTS.map((event, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={event.year}
                  className={`relative flex gap-3 sm:gap-4 ${
                    isLeft ? "col-start-1 flex-row-reverse text-right" : "col-start-3 text-left mt-26 md:mt-34"
                  }`}
                >
                  <div className="relative z-10 flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-zinc-400 bg-[#0a0a0a] mt-0.5" />
                  <div className="flex-1 min-w-0 pt-0">
                    <span className="font-display text-base sm:text-lg text-zinc-400 uppercase tracking-wide">
                      {event.year}
                    </span>
                    <h3 className="font-display text-lg sm:text-xl text-white uppercase tracking-wide mt-1">
                      {event.title}
                    </h3>
                    <p className="text-zinc-500 text-sm mt-1">{event.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
