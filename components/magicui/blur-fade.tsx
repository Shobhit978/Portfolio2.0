"use client";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export default function BlurFade({ children, delay = 0, className, yOffset = 6 }: { children: React.ReactNode; delay?: number; className?: string; yOffset?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: yOffset, filter: "blur(6px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ delay: 0.04 + delay, duration: 0.4, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
