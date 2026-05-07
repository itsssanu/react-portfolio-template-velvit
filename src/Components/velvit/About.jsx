import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import portrait from "../../assets/about-portrait.jpg";

const SKILLS = [
  { name: "UI/UX Design", value: 95 },
  { name: "Brand Identity", value: 80 },
  { name: "Web Design", value: 96 },
  { name: "Figma", value: 94 },
  { name: "Motion Design", value: 60 },
  { name: "Creative Direction", value: 79 },
];

function SkillBar({ skill, i }) {
  const ref = useRef(null);

  const inView = useInView(ref, {
    once: true,
    margin: "-50px",
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.7,
        delay: i * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative overflow-hidden rounded-[28px] border border-white/40 bg-gradient-to-br from-white/80 via-white/60 to-[#f7f3ff]/80 p-6 shadow-[0_10px_40px_rgba(180,160,255,0.12)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(180,160,255,0.2)]"
    >
      {/* soft glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#c7b8ff]/10 via-transparent to-[#ffd8f2]/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* top light */}
      <div className="absolute -top-20 right-0 h-40 w-40 rounded-full bg-[#d9cfff]/20 blur-3xl" />

      <div className="relative z-10">
        {/* heading */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h4 className="font-display text-[1.1rem] tracking-wide text-foreground">
              {skill.name}
            </h4>

            <p className="mt-1 text-xs uppercase tracking-[0.25em] text-foreground-40">
              Professional Skill
            </p>
          </div>

          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.4 + i * 0.08 }}
            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/50 bg-white/70 shadow-sm backdrop-blur"
          >
            <span className="text-sm font-medium text-foreground">
              {skill.value}%
            </span>
          </motion.div>
        </div>

        {/* progress line */}
        <div className="relative h-2 overflow-hidden rounded-full bg-[#efe9fe]">
          {/* animated gradient */}
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: `${skill.value}%` } : {}}
            transition={{
              duration: 1.2,
              delay: 0.2 + i * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative h-full rounded-full bg-gradient-to-r from-[#bfa8ff] via-[#d7c8ff] to-[#fdd0e8]"
          >
            {/* shine */}
            <motion.div
              animate={{
                x: ["-100%", "250%"],
              }}
              transition={{
                repeat: Infinity,
                duration: 2.8,
                ease: "linear",
              }}
              className="absolute top-0 h-full w-16 rotate-12 bg-white/40 blur-md"
            />
          </motion.div>
        </div>

        {/* bottom stats */}
        <div className="mt-5 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-foreground-40">
          <span>Creative</span>
          <span>Modern</span>
          <span>Interactive</span>
        </div>
      </div>
    </motion.div>
  );
}
export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const yImg = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="about" ref={ref} className="px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-start">
          <div className="relative">
            <motion.div style={{ y: yImg }} className="overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_80px_-30px_rgba(80,50,20,0.3)]">
              <img src={portrait} alt="About Velvit" width={1024} height={1024} loading="lazy" className="h-full w-full object-cover" />
            </motion.div>
            <motion.div
              style={{ rotate }}
              className="absolute -bottom-10 -right-6 grid h-36 w-36 place-items-center rounded-full bg-foreground text-background"
            >
              <svg viewBox="0 0 100 100" className="absolute h-full w-full">
                <defs>
                  <path id="circle" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
                </defs>
                <text className="fill-current text-[10px] uppercase tracking-[0.3em]">
                  <textPath href="#circle">— open for collaborations — available worldwide —</textPath>
                </text>
              </svg>
              <span className="font-display text-3xl">★</span>
            </motion.div>
          </div>

          <div>
            <p className="text-sm uppercase tracking-widest text-foreground-50">[ About me ]</p>
            <h2 className="font-display mt-4 text-6xl leading-[0.95] sm:text-6xl">
              Crafting thoughtful <em>digital experiences</em> with purpose.
            </h2>

            <p className="mt-6 text-foreground-65">
              I'm a creative designer focused on building visually engaging and user-centered digital experiences. From modern websites to brand identities, I blend aesthetics with functionality to create work that feels both meaningful and memorable.
            </p>

            <p className="mt-4 text-foreground-65">
              I enjoy transforming ideas into clean, impactful designs while exploring new trends, interactions, and creative directions. Every project is an opportunity to tell a story through design.
            </p>
          </div>
        </div>

        {/* Skills below image */}
        <div className="mt-24">
          <p className="text-sm uppercase tracking-widest text-foreground-50">
            [ Expertise ]
          </p>

          <h3 className="font-display mt-3 text-4xl sm:text-5xl">
            Creative tools & <em>design skills</em>.
          </h3>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((s, i) => (
              <SkillBar key={s.name} skill={s} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
