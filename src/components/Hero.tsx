/**
 * Hero – Full-screen dark hero. DIRT name, logo area. Car is a fixed layer from App and overlays the spacer below.
 */
import { motion } from "framer-motion";
import ParticleBackground from "./ParticleBackground";
import ScrollIndicator from "./ScrollIndicator";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#0a0a0a] overflow-hidden">
      {/* Soft vignette / spotlight */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 45%, rgba(30,30,30,0.4) 0%, transparent 60%), radial-gradient(ellipse 100% 100% at 50% 50%, transparent 0%, rgba(0,0,0,0.6) 100%)",
        }}
      />

      <ParticleBackground />

      {/* Logo from public/images + text */}
      <motion.div
        className="relative z-10 text-center px-4 mb-6 md:mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <img
          src="/images/notext_whitenegative.png"
          alt=""
          className="h-16 sm:h-20 md:h-24 w-auto mx-auto object-contain mb-4"
          aria-hidden
        />
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white uppercase">
          DIRT
        </h1>
        <motion.p
          className="font-display text-2xl sm:text-3xl md:text-4xl text-zinc-400 tracking-[0.2em] mt-1 uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          @ Purdue
        </motion.p>
        <motion.p
          className="text-sm sm:text-base text-zinc-500 tracking-[0.25em] uppercase mt-3 md:mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          Downtown Indy Rally Team
        </motion.p>
      </motion.div>

      {/* Spacer for fixed car (same car scrolls through transition from App) */}
      <div className="relative z-0 w-full min-h-[38vh] md:min-h-[40vh]" />

      {/* Tagline */}
      <motion.p
        className="relative z-10 text-zinc-500 text-sm sm:text-base md:text-lg mt-8 px-4 text-center font-medium italic max-w-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.7 }}
      >
        Built in the garage. Proven in the dirt.
      </motion.p>

      <ScrollIndicator />
    </section>
  );
}
