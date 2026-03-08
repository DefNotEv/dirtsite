/**
 * TeamCulture – Subteams (suspension/chassis, safety, trackside, powertrain) + sponsors.
 * Replace image placeholders with real team/build photos.
 */
import { motion } from "framer-motion";

const SUBTEAMS = [
  { id: "suspension", name: "Suspension & Chassis", tagline: "Geometry, dampers, and structure." },
  { id: "safety", name: "Safety", tagline: "Cages, harnesses, and systems." },
  { id: "trackside", name: "Trackside", tagline: "Data, strategy, and support." },
  { id: "powertrain", name: "Powertrain", tagline: "Engine, drivetrain, and tuning." },
] as const;

export default function TeamCulture() {
  return (
    <section className="relative min-h-screen w-full bg-[#0a0a0a] overflow-hidden">
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <motion.h2
          className="font-display text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-wide text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Build. Learn. Test.
        </motion.h2>
        <motion.p
          className="text-zinc-500 text-center max-w-2xl mx-auto mb-16 md:mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          Every car is the work of dedicated subteams.
        </motion.p>

        {/* Subteam cards – replace placeholder visuals with real photos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-24 md:mb-32">
          {SUBTEAMS.map((team, i) => (
            <motion.article
              key={team.id}
              className="group relative rounded-xl overflow-hidden border border-zinc-800/80 bg-zinc-900/40 hover:border-zinc-600/60 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              {/* Placeholder: swap for real image e.g. <img src={`/team-${team.id}.jpg`} alt="" /> */}
              <div className="aspect-[4/3] bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center text-zinc-600 text-sm uppercase tracking-widest">
                [Photo: {team.name}]
              </div>
              <div className="p-4 md:p-5">
                <h3 className="font-display text-lg sm:text-xl text-white uppercase tracking-wide group-hover:text-zinc-200 transition-colors">
                  {team.name}
                </h3>
                <p className="text-zinc-500 text-sm mt-1">{team.tagline}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Sponsors strip */}
        <motion.div
          className="border-t border-b border-zinc-800/80 py-10 md:py-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-zinc-500 text-xs uppercase tracking-[0.2em] text-center mb-8">
            Partners &amp; Sponsors
          </p>
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
            {/* Placeholder logos – replace with <img src="/sponsor-x.svg" alt="Sponsor" /> */}
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-10 w-24 md:h-12 md:w-28 rounded bg-zinc-800/80 flex items-center justify-center text-zinc-600 text-xs"
              >
                Sponsor {n}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
