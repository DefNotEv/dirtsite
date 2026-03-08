/**
 * GarageAbout – What DIRT is + 3 pillars. Same fixed car from App remains visible above.
 */
import { forwardRef } from "react";
import { motion } from "framer-motion";

const PILLARS = [
  {
    title: "Engineering",
    description: "Design, simulate, and validate systems from suspension to powertrain.",
  },
  {
    title: "Fabrication",
    description: "Build with your hands—welding, machining, and assembly in the shop.",
  },
  {
    title: "Racing",
    description: "Compete. Test. Iterate. From the garage to the stage.",
  },
] as const;

const GarageAbout = forwardRef<HTMLElement>(function GarageAbout(_, ref) {
  return (
    <section ref={ref} className="relative min-h-screen w-full bg-[#0d0d0d] overflow-hidden">
      {/* Garage atmosphere – replace with real image/video background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,10,0.95) 0%, rgba(15,15,15,0.98) 40%, #0d0d0d 100%), radial-gradient(ellipse 120% 80% at 50% 20%, rgba(40,40,40,0.15) 0%, transparent 50%)",
        }}
      />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'0.03\'/%3E%3C/svg%3E')] opacity-60 pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 flex flex-col items-center">
        {/* Spacer so content doesn’t sit under the fixed car when it has “landed” */}
        <div className="h-[30vh] min-h-[120px] shrink-0" />

        <motion.div
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-wide mb-6">
            What we do
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
            Downtown Indy Rally Team is Purdue&apos;s student-built rally program. We design, build,
            and race rally machines while learning the engineering, fabrication, and data systems
            behind motorsports.
          </p>
        </motion.div>

        {/* 3 pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 mt-16 md:mt-24 w-full max-w-5xl">
          {PILLARS.map((item, i) => (
            <motion.div
              key={item.title}
              className="text-center p-6 rounded-xl border border-zinc-800/80 bg-zinc-900/30 hover:border-zinc-600/50 hover:bg-zinc-800/40 transition-colors duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <h3 className="font-display text-xl sm:text-2xl text-white uppercase tracking-wide mb-2">
                {item.title}
              </h3>
              <p className="text-zinc-500 text-sm sm:text-base">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default GarageAbout;
