import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const mv = useMotionValue(0);
  const s = useSpring(mv, { duration: 2, stiffness: 60, damping: 20 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (inView) mv.set(to);
  }, [inView, mv, to]);
  useEffect(() => s.on("change", (v) => setN(Math.floor(v))), [s]);
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {suffix}
    </span>
  );
}

const STATS = [
  { value: 120, suffix: "+", label: "Creative projects completed" },
  { value: 95, suffix: "%", label: "Client satisfaction rate" },
  { value: 6, suffix: "+", label: "Years of design experience" },
  { value: 40, suffix: "+", label: "Brands collaborated with" },
  { value: 15, suffix: "+", label: "Countries reached worldwide" },
];

export default function Stats() {
  return (
    <section className="px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 max-w-3xl"
        >
          <p className="text-sm uppercase tracking-widest text-foreground-50">
            [ Achievements ]
          </p>

          <h2 className="font-display mt-4 text-6xl leading-[0.95] sm:text-7xl">
            Creativity backed by <em>results</em>
          </h2>

          <p className="mt-6 max-w-xl text-foreground-65">
            Every number represents meaningful collaborations, impactful design solutions, and a passion for creating experiences that leave a lasting impression.
          </p>
        </motion.div>

        <div className="grid gap-px overflow-hidden rounded-3xl border border-foreground-10 bg-foreground-10 sm:grid-cols-2 lg:grid-cols-5">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ backgroundColor: "oklch(0.96 0.02 295)" }}
              className="bg-background p-8"
            >
              <div className="font-display text-6xl">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-3 text-sm text-foreground-65">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
