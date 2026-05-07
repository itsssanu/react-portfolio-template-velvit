import { motion } from "framer-motion";
import a1 from "../../assets/avatar-1.jpg";
import a2 from "../../assets/avatar-2.jpg";
import a3 from "../../assets/avatar-3.jpg";

export default function Testimonial() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-8 flex justify-center -space-x-4">
          {[a1, a2, a3].map((src, i) => (
            <motion.img
              key={i}
              src={src}
              alt=""
              width={64}
              height={64}
              loading="lazy"
              initial={{ opacity: 0, scale: 0.6, x: -20 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}
              whileHover={{ y: -6, scale: 1.1, zIndex: 10 }}
              className="h-16 w-16 rounded-full border-4 border-background object-cover"
            />
          ))}
        </div>
        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-3xl italic leading-snug text-foreground sm:text-5xl"
        >
          "Working together was an incredible experience. Every detail was thoughtfully designed, and the final outcome perfectly captured our vision with creativity and clarity."
        </motion.blockquote>

        <p className="mt-8 font-medium text-foreground">
          Sophia Carter
        </p>

        <p className="text-sm font-medium text-foreground-65">
          Creative Director — Nova Studio
        </p>
      </div>
    </section>
  );
}
