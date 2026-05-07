import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

import {
  GithubIcon,
  LinkedinIcon,
} from "../ui/BrandIcons";

const NAV = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Blog", href: "/#blog" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/#contact" },
];

function BehanceIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M7.5 6H2v12h5.7c2.4 0 4.3-1.2 4.3-3.5 0-1.5-.8-2.5-2.1-2.9 1-.4 1.6-1.3 1.6-2.5C11.5 7 9.8 6 7.5 6zm-.3 4.7H4.4V8h2.7c1 0 1.6.4 1.6 1.3s-.6 1.4-1.5 1.4zm.3 5.3H4.4v-3.2h3.2c1.1 0 1.8.6 1.8 1.6 0 1.1-.7 1.6-1.9 1.6zM22 13c0-2.5-1.5-4.4-4.1-4.4-2.5 0-4.2 1.9-4.2 4.4s1.7 4.4 4.3 4.4c2 0 3.5-1 4-2.7h-2.2c-.3.6-.9.9-1.7.9-1.2 0-1.9-.7-2.1-2H22V13zm-6-1c.2-1.2.9-1.8 2-1.8s1.8.6 1.9 1.8H16zM14 6h5v1.4h-5V6z" />
    </svg>
  );
}

const SOCIALS = [
  { icon: LinkedinIcon, href: "#", label: "LinkedIn" },
  { icon: BehanceIcon, href: "#", label: "Behance" },
  { icon: GithubIcon, href: "#", label: "GitHub" },
];

function SocialBtn({ icon: Icon, href, label }) {
  return (
    <motion.a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
      whileHover={{ y: -3, rotate: -6, scale: 1.1 }}
      whileTap={{ scale: 0.92 }}
      className="grid h-10 w-10 place-items-center rounded-full border border-foreground-15 bg-background-65 text-foreground backdrop-blur transition-colors hover:bg-foreground hover:text-background"
    >
      <Icon className="h-4 w-4" />
    </motion.a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("/#home");

  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);

      const ids = NAV.map((n) => n.href.split("#")[1]);

      for (const id of ids) {
        const el = document.getElementById(id);

        if (!el) continue;

        const r = el.getBoundingClientRect();

        if (r.top <= 120 && r.bottom >= 120) {
          setActive("/#" + id);
          break;
        }
      }
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", onScroll);
  }, [location]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed top-4 z-50 w-[calc(100%-1rem)] max-w-5xl px-2"
      style={{
        left: "50%",
        marginLeft:
          "calc(-1 * min(50vw, 32rem) + 0.25rem)",
      }}
    >
      <motion.nav
        animate={{
          backgroundColor: scrolled
            ? "rgba(255,250,240,0.85)"
            : "rgba(255,250,240,0.5)",

          boxShadow: scrolled
            ? "0 12px 40px -10px rgba(80, 50, 20, 0.18)"
            : "0 4px 16px -8px rgba(80,50,20,0.08)",
        }}
        transition={{ duration: 0.4 }}
        className="flex items-center gap-3 rounded-full border border-foreground-10 px-3 py-2 backdrop-blur-xl"
      >
        {/* LOGO */}
        <Link
          to="/"
          className="font-display flex items-center gap-2 px-3 text-2xl"
        >
          <motion.span
            animate={{ scale: [1, 1.4, 1] }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="inline-block h-2 w-2 rounded-full bg-accent"
          />

          Velvit
        </Link>

        {/* DESKTOP NAV */}
        <ul className="ml-2 hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <li key={n.href} className="relative">
              <HashLink
                smooth
                to={n.href}
                onClick={() => setActive(n.href)}
                className={`relative inline-block rounded-full px-4 py-2 text-sm transition-colors ${
                  active === n.href
                    ? "text-background"
                    : "text-foreground-80 hover:text-foreground-65"
                }`}
              >
                {active === n.href && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute inset-0 -z-0 rounded-full bg-foreground"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}

                <span className="relative z-10">
                  {n.label}
                </span>
              </HashLink>
            </li>
          ))}
        </ul>

        {/* SOCIALS */}
        <div className="ml-auto hidden items-center gap-2 md:flex">
          {SOCIALS.map((s) => (
            <SocialBtn key={s.label} {...s} />
          ))}
        </div>

        {/* MOBILE BTN */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="ml-auto grid h-10 w-10 place-items-center rounded-full border border-foreground-15 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? (
            <X className="h-4 w-4" />
          ) : (
            <Menu className="h-4 w-4" />
          )}
        </button>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-2 rounded-3xl border border-foreground-10 bg-background-92 p-4 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV.map((n) => (
                <li key={n.href}>
                  <HashLink
                    smooth
                    to={n.href}
                    onClick={() => {
                      setActive(n.href);
                      setOpen(false);
                    }}
                    className={`block rounded-2xl px-4 py-3 text-base transition-colors ${
                      active === n.href
                        ? "bg-foreground text-background"
                        : "hover:bg-foreground-10"
                    }`}
                  >
                    {n.label}
                  </HashLink>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex gap-2 border-t border-foreground-10 pt-3">
              {SOCIALS.map((s) => (
                <SocialBtn key={s.label} {...s} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}