/**
 * ScrollIndicator – Small hint to scroll. Fades out on scroll (handled by parent/GSAP if needed).
 */
import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.8, duration: 0.6 }}
    >
      <span className="text-xs uppercase tracking-[0.3em] text-zinc-500 font-medium">
        Scroll
      </span>
      <motion.div
        className="w-6 h-10 rounded-full border-2 border-zinc-500/60 flex justify-center pt-2"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-1.5 h-1.5 rounded-full bg-zinc-500/80" />
      </motion.div>
    </motion.div>
  );
}
