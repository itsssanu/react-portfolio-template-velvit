import { motion } from "framer-motion";
import { useState } from "react";
import { Send, User, Mail, MessageSquare } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "../ui/BrandIcons";
import { useForm } from "@formspree/react";

function DribbbleIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm6.605 4.61a8.502 8.502 0 0 1 1.93 5.314c-.281-.054-3.101-.629-5.943-.271-.065-.141-.12-.293-.184-.445a25.4 25.4 0 0 0-.564-1.236c3.145-1.28 4.577-3.124 4.761-3.362zM12 3.475c2.17 0 4.154.813 5.66 2.146-.152.215-1.443 1.941-4.48 3.08-1.399-2.57-2.95-4.675-3.189-5A8.687 8.687 0 0 1 12 3.475zm-3.633.803a53.896 53.896 0 0 1 3.167 4.935c-3.992 1.063-7.517 1.04-7.896 1.04a8.581 8.581 0 0 1 4.729-5.975zM3.453 12.01v-.26c.37.01 4.512.065 8.775-1.215.247.477.477.965.694 1.453-.109.033-.228.065-.336.098-4.404 1.42-6.747 5.303-6.942 5.629a8.522 8.522 0 0 1-2.19-5.705zM12 20.547a8.482 8.482 0 0 1-5.239-1.8c.152-.315 1.888-3.656 6.703-5.337.022-.01.033-.01.054-.022a35.318 35.318 0 0 1 1.823 6.475 8.4 8.4 0 0 1-3.341.684zm4.761-1.465c-.086-.52-.542-3.015-1.659-6.084 2.679-.423 5.022.271 5.314.369a8.468 8.468 0 0 1-3.655 5.715z" />
    </svg>
  );
}

const SOCIALS = [
  { label: "Twitter", icon: TwitterIcon, color: "oklch(0.85 0.12 240)" },
  { label: "Dribbble", icon: DribbbleIcon, color: "oklch(0.78 0.16 0)" },
  { label: "GitHub", icon: GithubIcon, color: "oklch(0.78 0.16 30)" },
  { label: "LinkedIn", icon: LinkedinIcon, color: "oklch(0.65 0.15 240)" },
];

function SocialPill({ social }) {
  const Icon = social.icon;
  return (
    <motion.a
      // href="#"
      whileHover="hover"
      initial="rest"
      animate="rest"
      className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-background-30 px-5 py-2.5 text-sm transition-colors hover:border-background"
    >
      <motion.span
        variants={{ rest: { scale: 0, opacity: 0 }, hover: { scale: 1.5, opacity: 1 } }}
        transition={{ duration: 0.5 }}
        className="absolute inset-0 -z-0 origin-center rounded-full"
        style={{ backgroundColor: social.color }}
      />
      <motion.span
        variants={{ rest: { x: -20, opacity: 0, rotate: -90 }, hover: { x: 0, opacity: 1, rotate: 0 } }}
        transition={{ duration: 0.4 }}
        className="relative z-10"
      >
        <Icon className="h-4 w-4" />
      </motion.span>
      <motion.span
        variants={{ rest: { x: 0 }, hover: { x: 2 } }}
        className="relative z-10"
      >
        {social.label}
      </motion.span>
    </motion.a>
  );
}

function Field({ name, icon: Icon, label, type = "text", value, onChange, multiline, required = false }) {
  const [focused, setFocused] = useState(false);
  const Tag = multiline ? "textarea" : "input";
  return (
    <div className="relative">
      <motion.div
        animate={{
          borderColor: focused ? "rgba(255,250,240,0.9)" : "rgba(255,250,240,0.2)",
          backgroundColor: focused ? "rgba(255,250,240,0.06)" : "rgba(255,250,240,0.02)",
        }}
        className="flex items-start gap-3 rounded-2xl border px-5 py-4"
      >
        <Icon className="mt-1 h-4 w-4 shrink-0 text-background-65" />
        <div className="flex-1">
          <motion.label
            animate={{
              y: focused || value ? -8 : 8,
              fontSize: focused || value ? "0.7rem" : "0.95rem",
              opacity: focused || value ? 0.7 : 0.5,
            }}
            className="pointer-events-none block origin-left uppercase tracking-wider text-background"
          >
            {label}
          </motion.label>
          <Tag
            name={name}
            type={type}
            rows={multiline ? 4 : undefined}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            maxLength={multiline ? 1000 : 255}
            required={required}
            className="w-full resize-none border-0 bg-transparent text-base text-background placeholder-background-40 outline-none"
          />
        </div>
      </motion.div>
    </div>
  );
}

export default function Footer() {
  // add your ID from Formspree to the .env file as VITE_FORMSPREE_ID
  const [state, handleSubmit] = useForm(import.meta.env.VITE_FORMSPREE_ID);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      return;
    }

    const result = await handleSubmit(e);

    if (result?.body?.ok || state.succeeded) {
      setIsSent(true);
      setTimeout(() => {
        setIsSent(false);
      }, 3000);
    }
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <footer id="contact" className="bg-foreground px-6 pb-10 pt-24 text-background">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="font-display text-balance text-6xl leading-[0.95] sm:text-8xl md:text-[8rem]"
        >
          Let's create <em>together</em>.
        </motion.h2>

        {/* Contact form */}
        <div className="mt-20 grid gap-12 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <p className="text-sm uppercase tracking-widest text-background-50">[ Get in touch ]</p>
            <h3 className="font-display mt-3 text-4xl">Tell me about your project.</h3>
            <p className="mt-4 text-background-65">
              Whether it's a brand-new idea or a refresh of something existing, I read every message and reply within 24 hours.
            </p>
            <div className="mt-8 space-y-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-background-50">Email</p>
                <a href="mailto:hi@velvit.studio" className="mt-1 block text-xl">hi@velvit.studio</a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-background-50">Studio</p>
                <p className="mt-1 text-xl">Los Angeles, CA</p>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={onSubmit}
            className="space-y-4 lg:col-span-3"
          >
            <Field name="name" icon={User} label="Your name" value={name} onChange={setName} required />
            <Field name="email" icon={Mail} label="Email address" type="email" value={email} onChange={setEmail} required />
            <Field name="message" icon={MessageSquare} label="Your message" value={message} onChange={setMessage} multiline required />

            <motion.button
              type="submit"
              disabled={state.submitting}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-3 rounded-full bg-background px-7 py-4 text-sm font-medium text-foreground disabled:opacity-60"
            >
              {state.submitting ? "Sending..." : isSent ? "Message sent ✓" : "Send message"}
              <motion.span animate={state.succeeded ? { rotate: 45, x: 4 } : {}}>
                <Send className="h-4 w-4" />
              </motion.span>
            </motion.button>
          </motion.form>
        </div>

        {/* Socials */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-background-15 pt-10 sm:flex-row sm:items-center">
          <p className="text-sm uppercase tracking-widest text-background-50">Find me online</p>
          <div className="flex flex-wrap gap-3">
            {SOCIALS.map((s) => <SocialPill key={s.label} social={s} />)}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 text-sm text-background-65 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Velvit Studio. Crafted with care.</p>
          <p>Built with React, Tailwind & Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
