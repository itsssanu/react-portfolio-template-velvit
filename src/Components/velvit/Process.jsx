import { motion } from "framer-motion";

const STEPS = [
  {
    n: "01",
    title: "Discover & Research",
    desc: "Understanding the brand, audience, and goals through research and creative exploration to build a strong design foundation.",
  },
  {
    n: "02",
    title: "Concept & Strategy",
    desc: "Transforming ideas into meaningful concepts by combining visual direction, storytelling, and strategic thinking.",
  },
  {
    n: "03",
    title: "Design & Build",
    desc: "Crafting engaging interfaces and experiences with attention to layout, interaction, typography, and usability.",
  },
  {
    n: "04",
    title: "Refine & Deliver",
    desc: "Polishing every detail to ensure the final outcome feels cohesive, modern, and ready for impactful launch.",
  },
];

export default function Process() {
  return (
    <section className="bg-foreground px-6 py-32 text-background">
      <div className="mx-auto max-w-6xl">
        <div className="mb-20 grid gap-10 lg:grid-cols-2">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-6xl leading-[0.95] sm:text-6xl"
          >
            Designing experiences with <em>clarity & creativity</em>.
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex flex-col items-start justify-end gap-6"
          >
            <p className="text-background-80">
              My design process focuses on blending creativity with strategy — from understanding user needs to crafting polished digital experiences that feel intuitive and visually impactful.
            </p>
            <a href="#contact" className="inline-flex items-center gap-3 rounded-full border border-background-30 bg-background-5 px-6 py-3 text-sm transition-colors hover:bg-background hover:text-foreground">
              Start a project
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
            </a>
          </motion.div>
        </div>

        <div className="grid gap-px overflow-hidden rounded-3xl border border-background-10 bg-background-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ backgroundColor: "rgba(255,255,255,0.06)" }}
              className="group relative bg-foreground p-8"
            >
              <span className="font-display text-sm text-background-50">({s.n})</span>
              <h3 className="mt-6 text-2xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-background-65">{s.desc}</p>
              <motion.div
                aria-hidden
                className="mt-8 h-px w-8 bg-accent"
                initial={{ width: 0 }}
                whileInView={{ width: 32 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
