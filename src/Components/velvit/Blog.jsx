import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import b1 from "../../assets/blog-1.jpg";
import b2 from "../../assets/blog-2.jpg";

const POSTS = [
  {
    img: b1,
    title: "Creating timeless UI designs that stay visually relevant.",
    excerpt: "Exploring the principles behind clean interfaces, balanced layouts, and modern visual consistency.",
    date: "Mar 12, 2026",
    tag: "UI Design",
  },
  {
    img: b2,
    title: "Why strong branding starts with visual storytelling.",
    excerpt: "How colors, typography, and design direction shape memorable brand experiences.",
    date: "Feb 28, 2026",
    tag: "Branding",
  },
  {
    img: b1,
    title: "Designing smoother user experiences through motion.",
    excerpt: "A look into subtle animations and transitions that make interfaces feel intuitive and alive.",
    date: "Feb 14, 2026",
    tag: "Motion",
  },
  {
    img: b2,
    title: "Minimalism in design: less clutter, more impact.",
    excerpt: "Understanding how simplicity improves usability, focus, and overall visual harmony.",
    date: "Jan 30, 2026",
    tag: "Creative",
  },
  {
    img: b1,
    title: "Typography trends shaping modern digital products.",
    excerpt: "From expressive headlines to readable interfaces — typography continues to define great experiences.",
    date: "Jan 18, 2026",
    tag: "Typography",
  },
  {
    img: b2,
    title: "Building a portfolio that truly reflects your style.",
    excerpt: "Practical insights for designers looking to showcase their work with clarity and confidence.",
    date: "Dec 22, 2025",
    tag: "Portfolio",
  },
];

export default function Blog() {
  const [count, setCount] = useState(2);

  return (
    <section id="blog" className="px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-sm uppercase tracking-widest text-foreground-50">
              [ Insights & Articles ]
            </p>

            <h2 className="font-display mt-4 text-6xl leading-[0.95] sm:text-7xl">
              Thoughts on <em>design & creativity</em>
            </h2>
          </div>
          <p className="max-w-md text-foreground-65">
            I share insights on modern design — creative <span className="text-foreground">ideas</span>,{" "}
            <span className="text-foreground">inspiration</span>, and{" "}
            <span className="text-foreground">experiences</span> from branding, UI/UX, and digital creativity.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          <AnimatePresence>
            {POSTS.slice(0, count).map((p, i) => (
              <motion.a
                // href="#"
                key={p.title + i}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
                whileHover="hover"
                className="group block overflow-hidden rounded-[2rem] bg-white p-3 shadow-[0_30px_80px_-30px_rgba(80,50,20,0.3)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem]">
                  <motion.img
                    src={p.img}
                    alt={p.title}
                    width={1024}
                    height={768}
                    loading="lazy"
                    variants={{ hover: { scale: 1.07 } }}
                    transition={{ duration: 0.7 }}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-background-92 px-3 py-1 text-xs uppercase tracking-wider backdrop-blur">{p.tag}</span>
                </div>
                <div className="px-4 pb-4 pt-6">
                  <p className="text-xs uppercase tracking-wider text-foreground-50">{p.date}</p>
                  <h3 className="mt-3 text-2xl font-semibold leading-snug">{p.title}</h3>
                  <p className="mt-3 text-sm text-foreground-50">{p.excerpt}</p>
                  <motion.div variants={{ hover: { x: 6 } }} className="mt-5 inline-flex items-center gap-2 text-sm font-medium">
                    Read more <ArrowRight className="h-4 w-4" />
                  </motion.div>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </div>

        {count < POSTS.length && (
          <div className="mt-12 flex justify-center">
            <motion.button
              onClick={() => setCount((c) => Math.min(c + 2, POSTS.length))}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="group relative overflow-hidden rounded-full border border-foreground bg-foreground px-8 py-4 text-sm font-medium text-background"
            >
              <span className="relative z-10">Explore more posts</span>
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
}
