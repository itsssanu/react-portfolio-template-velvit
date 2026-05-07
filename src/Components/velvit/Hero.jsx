import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { LayersIcon } from "../ui/BrandIcons";
import { FiFigma } from "react-icons/fi";
import { MdOutlineAutoFixHigh } from "react-icons/md";
import { LuRocket } from "react-icons/lu"; 

const TAGS = [
  { label: "Interaction Design", icon:  MdOutlineAutoFixHigh },
  { label: "Design Systems", icon: LayersIcon },
  { label: "Figma to Code", icon: FiFigma },
  { label: "Launch & Iterate", icon: LuRocket },
];

function Word({ children, delay = 0 }) {
  return (
    <span className="relative inline-block overflow-hidden align-baseline pr-[0.18em]">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        className="inline-block"
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 80, damping: 18 });
  const sy = useSpring(y, { stiffness: 80, damping: 18 });
  const tx = useTransform(sx, [-200, 200], [-15, 15]);
  const ty = useTransform(sy, [-200, 200], [-12, 12]);

  const ref = useRef(null);
  useEffect(() => {
    const onMove = (e) => {
      const rect = ref.current?.getBoundingClientRect();
      if (!rect) return;
      x.set(e.clientX - rect.left - rect.width / 2);
      y.set(e.clientY - rect.top - rect.height / 2);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [x, y]);

  return (
    <section id="home" ref={ref} className="grain relative overflow-hidden pb-24 pt-36 sm:pt-44">
      <motion.div
        style={{ x: tx, y: ty }}
        className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-peach-60 blur-3xl"
      />
      <motion.div
        style={{ x: useTransform(sx, [-200, 200], [10, -10]), y: useTransform(sy, [-200, 200], [10, -10]) }}
        className="pointer-events-none absolute -right-20 top-80 h-80 w-80 rounded-full bg-mint-60 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-display text-3xl text-foreground-80 sm:text-4xl"
        >
          Hey there —
        </motion.p>

        <h1 className="mt-4 text-balance text-[14vw] font-semibold leading-[0.95] tracking-tight text-foreground sm:text-7xl md:text-[7.5rem]">
          <span className="block">
            <Word delay={0.1}>I'm</Word>
            <Word delay={0.2}>Velvit,</Word>
          </span>
          <span className="font-display block italic text-foreground-92">
            <Word delay={0.35}>shaping</Word>
            <Word delay={0.45}>digital</Word>
            <Word delay={0.55}>stories.</Word>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mx-auto mt-8 max-w-2xl text-balance text-base text-foreground-65 sm:text-lg"
        >
          I partner with founders and teams to design <span className="text-foreground">expressive interfaces</span> and <span className="text-foreground">living brand systems</span> — turning early sketches into shipped products that feel alive.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {TAGS.map((t, i) => {
            const Icon = t.icon;
            return (
              <motion.button
                key={t.label}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.1 + i * 0.08 }}
                whileHover={{ y: -4, scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                className="group relative flex items-center gap-2 overflow-hidden rounded-full border border-foreground-65 bg-background-65 px-4 py-2 text-sm font-medium text-foreground-65 backdrop-blur transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
              >
                <motion.span
                  className="absolute inset-0 -z-0 bg-foreground"
                  initial={{ y: "100%" }}
                  whileHover={{ y: 0 }}
                  transition={{ duration: 0.4 }}
                />
                <Icon className="relative z-10 h-4 w-4 transition-transform group-hover:rotate-12" />
                <span className="relative z-10">{t.label}</span>
              </motion.button>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
