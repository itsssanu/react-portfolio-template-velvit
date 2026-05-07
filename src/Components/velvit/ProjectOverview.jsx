import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../velvit/Navbar";
import { PROJECTS } from "../velvit/projects";

export default function ProjectOverview() {
    const { title } = useParams();
    const navigate = useNavigate();

    const project = PROJECTS.find((p) => p.slug === title);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (!project) {
        return (
            <main className="min-h-screen grid place-items-center">
                <p>Project not found</p>
            </main>
        );
    }

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-background px-6 pb-24 pt-40 text-foreground">
                <div className="mx-auto max-w-6xl">
                    {/* Back */}
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-sm text-foreground-60 transition hover:text-foreground"
                    >
                        ← Back to home
                    </Link>

                    {/* Hero */}
                    <div className="mt-10 grid gap-16 lg:grid-cols-2 lg:items-end">
                        <div>
                            <p className="text-sm uppercase tracking-widest text-foreground-50">
                                [{project.category}]
                            </p>

                            <motion.h1
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                                className="font-display mt-6 text-6xl leading-[0.95] sm:text-7xl md:text-8xl"
                            >
                                {project.title}
                            </motion.h1>
                        </div>

                        <motion.p
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="max-w-lg text-lg leading-relaxed text-foreground-65"
                        >
                            {project.overview}
                        </motion.p>
                    </div>

                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="mt-20 overflow-hidden rounded-[2.5rem] bg-white shadow-[0_30px_100px_-40px_rgba(0,0,0,0.25)]"
                    >
                        <img
                            src={project.image}
                            alt={project.title}
                            className="h-full w-full object-cover"
                        />
                    </motion.div>

                    {/* Details */}
                    <div className="mt-24 grid gap-16 lg:grid-cols-3">
                        <div>
                            <p className="text-sm uppercase tracking-widest text-foreground-50">
                                Year
                            </p>

                            <p className="mt-4 text-2xl">{project.year}</p>
                        </div>

                        <div>
                            <p className="text-sm uppercase tracking-widest text-foreground-50">
                                Services
                            </p>

                            <p className="mt-4 text-2xl">{project.category}</p>
                        </div>

                        <div>
                            <p className="text-sm uppercase tracking-widest text-foreground-50">
                                Overview
                            </p>

                            <p className="mt-4 leading-relaxed text-foreground-65">
                                This project focused on creating a refined and immersive digital
                                experience through strategic design thinking, visual storytelling,
                                and seamless interaction design.
                            </p>
                        </div>
                    </div>

                    {/* Challenge & Solution */}
                    <div className="mt-32 grid gap-16 lg:grid-cols-2">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <p className="text-sm uppercase tracking-widest text-foreground-50">
                                Challenge
                            </p>

                            <h2 className="font-display mt-5 text-4xl leading-tight">
                                Creating a modern experience that feels both elegant and intuitive.
                            </h2>

                            <p className="mt-6 leading-relaxed text-foreground-65">
                                The primary challenge was balancing strong visual storytelling with
                                usability and clarity. Every interaction needed to feel intentional
                                while maintaining a seamless and accessible user experience across
                                devices.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                        >
                            <p className="text-sm uppercase tracking-widest text-foreground-50">
                                Solution
                            </p>

                            <h2 className="font-display mt-5 text-4xl leading-tight">
                                A refined digital identity powered by thoughtful interaction design.
                            </h2>

                            <p className="mt-6 leading-relaxed text-foreground-65">
                                Through structured layouts, elegant typography, immersive visuals,
                                and subtle motion design, the final experience delivers a polished
                                interface that feels modern, premium, and emotionally engaging.
                            </p>
                        </motion.div>
                    </div>

                    {/* Showcase */}
                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="mt-32 overflow-hidden rounded-[2.5rem]"
                    >
                        <img
                            src={project.image}
                            alt={project.title}
                            className="h-full w-full object-cover"
                        />
                    </motion.div>

                    {/* Project Stats */}
                    <div className="mt-32 grid gap-px overflow-hidden rounded-[2rem] border border-foreground-10 bg-foreground-10 sm:grid-cols-3">
                        {[
                            { label: "Timeline", value: "6 Weeks" },
                            { label: "Role", value: "Lead Designer" },
                            { label: "Tools", value: "Figma, Framer" },
                        ].map((item, i) => (
                            <motion.div
                                key={item.label}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-background p-10"
                            >
                                <p className="text-sm uppercase tracking-widest text-foreground-50">
                                    {item.label}
                                </p>

                                <h3 className="mt-4 text-3xl">
                                    {item.value}
                                </h3>
                            </motion.div>
                        ))}
                    </div>

                    {/* CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="mt-32 text-center"
                    >
                        <p className="text-sm uppercase tracking-widest text-foreground-50">
                            Interested in working together?
                        </p>

                        <h2 className="font-display mt-5 text-5xl leading-tight sm:text-6xl">
                            Let's build something <em>meaningful</em>.
                        </h2>

                        <button
                            onClick={() => {
                                navigate("/");

                                setTimeout(() => {
                                    const section = document.getElementById("contact");

                                    if (section) {
                                        section.scrollIntoView({
                                            behavior: "smooth",
                                        });
                                    }
                                }, 200);
                            }}
                            className="mt-10 inline-flex items-center gap-3 rounded-full border border-foreground bg-foreground px-8 py-4 text-sm font-medium text-background transition-colors hover:bg-background hover:text-foreground"
                        >
                            Start a Project
                        </button>
                    </motion.div>
                </div>
            </main>
        </>
    );
}