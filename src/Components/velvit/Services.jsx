import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus } from "lucide-react";

const SERVICES = [
  {
    title: "Mobile Design",
    color: "rgb(224,175,138)",
    desc: "Native-feeling iOS & Android product flows, design systems and prototype handoff that engineering teams actually enjoy building from.",
    deliverables: ["Wireframes", "Hi-fi screens", "Prototype", "Design tokens"],
  },
  {
    title: "UX & Product Design",
    color: "rgb(160,210,185)",
    desc: "End-to-end product thinking — research, IA, journeys and pixel-perfect UI built around real user behavior and business goals.",
    deliverables: ["User research", "Journey maps", "Interaction design", "Usability testing"],
  },
  {
    title: "Identity & Branding",
    color: "rgb(195,175,225)",
    desc: "Logos, type systems and brand guidelines crafted to feel timeless yet unmistakably yours, across digital and print.",
    deliverables: ["Logo suite", "Brand guide", "Color & type", "Templates"],
  },
  {
    title: "Illustration",
    color: "rgb(230,155,125)",
    desc: "Custom illustrations, spot icons and editorial artwork that give your product a warm, distinctive personality.",
    deliverables: ["Hero art", "Icon set", "Story scenes", "Animated GIFs"],
  },
  {
    title: "Web Development",
    color: "rgb(224,175,138)",
    desc: "Production-ready React, Tailwind and Framer Motion sites tuned for performance, accessibility and SEO.",
    deliverables: ["React build", "CMS hookup", "SEO & meta", "Performance audit"],
  },
  {
    title: "Shopify Integration",
    color: "rgb(160,210,185)",
    desc: "Custom Shopify themes and storefront experiences that convert browsers into loyal customers.",
    deliverables: ["Theme build", "Product pages", "Checkout polish", "Analytics"],
  },
];

function Row({ service, index, open, onToggle }) {
  return (
    <motion.div
      animate={{
        boxShadow: open
          ? "0 25px 60px -25px rgba(0,0,0,0.12)"
          : "0 0 0 rgba(0,0,0,0)",
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className="mb-2 overflow-hidden rounded-3xl border border-foreground-10 bg-white/40 backdrop-blur-md"
    >
      <button
        onClick={onToggle}
        className={`group flex w-full items-center gap-5 px-6 py-8 text-left transition-all duration-300 ${open
            ? "bg-white/40"
            : "hover:bg-white/30"
          }`}
      >
        {/* Number */}
        <span className="font-sans text-xs tracking-widest text-foreground-50">
          (0{index + 1})
        </span>

        {/* Color dot */}
        <motion.span
          animate={{ scale: open ? 1.5 : 1 }}
          transition={{ duration: 0.3 }}
          className="h-2.5 w-2.5 shrink-0 rounded-full"
          style={{ backgroundColor: service.color }}
        />

        {/* Title */}
        <motion.h3
          animate={{ x: open ? 6 : 0 }}
          transition={{ duration: 0.3 }}
          className="font-display flex-1 text-4xl leading-none tracking-[-0.03em] sm:text-4xl"
        >
          {service.title}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: open ? 80 : 0 }}
            transition={{ duration: 0.4 }}
            className="mt-3 h-px rounded-full"
            style={{ backgroundColor: service.color }}
          />
        </motion.h3>

        {/* Preview tags — hidden on mobile */}
        <div className="ml-auto hidden items-center gap-2 md:flex">
          {service.deliverables.slice(0, 2).map((d) => (
            <span
              key={d}
              className="rounded-full border border-foreground-15 px-3 py-1 text-xs text-foreground-50"
            >
              {d}
            </span>
          ))}
        </div>

        {/* Plus / Close button */}
        <motion.div
          animate={{
            rotate: open ? 45 : 0,
            backgroundColor: open ? "var(--foreground)" : "transparent",
          }}
          transition={{ duration: 0.3 }}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-foreground-20"
        >
          <Plus
            className={`h-4 w-4 transition-colors ${open ? "text-background" : "text-foreground"
              }`}
          />
        </motion.div>
      </button>

      {/* Expanded body */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-10 border-t border-foreground-10 px-6 pb-10 pt-8 md:grid-cols-3">
              <p className="text-sm leading-relaxed text-foreground-65 md:col-span-2 md:pl-14">
                {service.desc}
              </p>
              <ul className="space-y-2.5">
                {service.deliverables.map((d, i) => (
                  <motion.li
                    key={d}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-center gap-3 text-sm text-foreground-65"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: service.color }}
                    />
                    {d}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Services() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="services" className="relative overflow-hidden px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="text-sm uppercase tracking-widest text-foreground-50">
            [ My capabilities ]
          </p>
          <h2 className="font-display mt-4 text-6xl leading-[0.95] sm:text-7xl md:text-8xl">
            Services I <em>offer</em>
          </h2>
          <p className="mt-6 max-w-lg leading-relaxed text-foreground-65">
            Click any service to expand — meticulously crafted offerings
            tailored to your{" "}
            <span className="text-foreground">unique needs</span>.
          </p>
        </motion.div>

        <div className="space-y-5">
          {SERVICES.map((s, i) => (
            <Row
              key={s.title}
              service={s}
              index={i}
              open={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}