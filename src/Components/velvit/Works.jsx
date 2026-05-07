import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { GithubIcon } from "../ui/BrandIcons";
import { PROJECTS } from "./Projects";

import w1 from "../../assets/work-1.jpg";
import w2 from "../../assets/work-2.jpg";
import w3 from "../../assets/work-3.jpg";
import w4 from "../../assets/work-4.jpg";



function Project({ project, index }) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.95, 1, 1.05]
  );

  const slug = project.title.toLowerCase().replaceAll(" ", "-");

  return (
    <Link to={`/project/${slug}`}>
      <motion.article
        ref={ref}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`group grid items-center gap-10 lg:grid-cols-2 ${
          index % 2 ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        {/* LEFT CONTENT */}
        <div>
          <p className="text-sm uppercase tracking-widest text-foreground-50">
            0{index + 1} — {project.tags}
          </p>

          <h3 className="font-display mt-3 text-5xl leading-[1.05] sm:text-6xl">
            {project.title.split(" ").map((w, i) => (
              <span
                key={i}
                className="mr-3 inline-block overflow-hidden align-bottom"
              >
                <motion.span
                  initial={{ y: "100%" }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: i * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h3>

          <p className="mt-5 max-w-md text-foreground-65">
            {project.desc}
          </p>

          <motion.div
            whileHover={{ x: 6 }}
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-foreground bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-background hover:text-foreground"
          >
            Explore Project

            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </motion.div>
        </div>

        {/* RIGHT IMAGE */}
        <motion.div
          whileHover="hover"
          className="relative block overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_80px_-30px_rgba(80,50,20,0.4)]"
        >
          <motion.div
            style={{ y, scale }}
            className="aspect-[5/4] w-full overflow-hidden"
          >
            <motion.img
              src={project.img}
              alt={project.title}
              width={1024}
              height={768}
              loading="lazy"
              variants={{
                hover: { scale: 1.06 },
              }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full w-full object-cover"
            />
          </motion.div>

          {/* YEAR */}
           <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute right-5 top-5 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white backdrop-blur-xl"
            >
              {project.year}
            </motion.div>

          {/* BADGE */}
          <motion.div
            variants={{
              hover: { opacity: 1, y: 0 },
            }}
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4 }}
            className="absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2 text-sm text-background"
          >
            <GithubIcon className="h-4 w-4" />
            Preview
          </motion.div>
        </motion.div>
      </motion.article>
    </Link>
  );
}

export default function Works() {
  return (
    <section id="work" className="px-6 py-32">
      <div className="mx-auto max-w-6xl">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-sm uppercase tracking-widest text-foreground-50">
              [ Featured Projects ]
            </p>

            <h2 className="font-display mt-4 text-6xl leading-[0.95] sm:text-7xl md:text-8xl">
              Selected <em>creative work</em>
            </h2>
          </div>

          <p className="max-w-md text-foreground-65">
            I design modern digital experiences that combine{" "}
            <span className="text-foreground">visual clarity</span>,{" "}
            <span className="text-foreground">creativity</span>, and
            purposeful interaction across branding, web,
            <span className="text-foreground">
              {" "}
              and product design
            </span>
            .
          </p>
        </motion.div>

        {/* PROJECTS */}
        <div className="space-y-32">
          {PROJECTS.map((p, i) => (
            <Project key={p.title} project={p} index={i} />
          ))}
        </div>

        {/* MORE WORK BUTTON */}
        <div className="mt-20 flex justify-center">
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="rounded-full border border-foreground bg-foreground px-8 py-4 text-sm font-medium text-background transition-colors hover:bg-background hover:text-foreground"
          >
            View More Work
          </motion.button>
        </div>
      </div>
    </section>
  );
}