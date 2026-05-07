import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 400, damping: 28 });
  const sy = useSpring(y, { stiffness: 400, damping: 28 });
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target;
      const isInteractive = t.closest("a, button, [data-cursor]");
      setHover(!!isInteractive);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden -translate-x-1/2 -translate-y-1/2 lg:block"
    >
      <motion.div
        animate={{ scale: hover ? 2.2 : 1, backgroundColor: hover ? "rgba(255,255,255,0)" : "oklch(0.18 0.02 280)" }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="h-3 w-3 rounded-full border border-foreground"
      />
    </motion.div>
  );
}
