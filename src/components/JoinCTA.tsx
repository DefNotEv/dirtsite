/**
 * JoinCTA – Full-width call to action. Join the Team / Partner With Us.
 * Add real links (e.g. to Typeform, email, or internal page) when ready.
 */
import { motion } from "framer-motion";

export default function JoinCTA() {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#0a0a0a] overflow-hidden py-20 md:py-28">
      {/* Subtle gradient for depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 100% 80% at 50% 50%, rgba(30,30,30,0.3) 0%, transparent 70%)",
        }}
      />

      <motion.div
        className="relative z-10 text-center px-4 max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white uppercase tracking-tight mb-6">
          Ready to get dirty?
        </h2>
        <p className="text-zinc-400 text-base sm:text-lg mb-12 md:mb-14">
          Join the team. Partner with us. Be part of what we build.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {/* Replace href with real signup/join link */}
          <motion.a
            href="#join"
            className="px-8 py-4 rounded-lg bg-white text-black font-semibold text-sm uppercase tracking-wider hover:bg-zinc-200 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Join the Team
          </motion.a>
          <motion.a
            href="#partner"
            className="px-8 py-4 rounded-lg border-2 border-zinc-500 text-white font-semibold text-sm uppercase tracking-wider hover:border-white hover:bg-white/5 transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Partner With Us
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
