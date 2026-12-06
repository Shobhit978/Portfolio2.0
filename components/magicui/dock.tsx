"use client";
import { Children, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, MotionValue } from "framer-motion";

export function Dock({ children }: { children: React.ReactNode }) {
  const mouseX = useMotionValue(Infinity);
  return (
    <motion.div onMouseMove={(e) => mouseX.set(e.pageX)} onMouseLeave={() => mouseX.set(Infinity)}
      className="mx-auto flex h-14 items-end gap-1.5 rounded-full border bg-background/80 px-2 pb-2 shadow-lg backdrop-blur-md">
      {Children.map(children, (c) => <DockSlot mouseX={mouseX}>{c}</DockSlot>)}
    </motion.div>
  );
}
function DockSlot({ mouseX, children }: { mouseX: MotionValue<number>; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const dist = useTransform(mouseX, (v: number) => v - ((ref.current?.getBoundingClientRect().x ?? 0) + 20));
  const size = useSpring(useTransform(dist, [-120, 0, 120], [40, 64, 40]), { mass: 0.1, stiffness: 150, damping: 12 });
  return <motion.div ref={ref} style={{ width: size, height: size }} className="group relative flex aspect-square items-center justify-center rounded-full hover:bg-muted">{children}</motion.div>;
}
export function Tip({ label }: { label: string }) {
  return <span role="tooltip" className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs text-background opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">{label}</span>;
}
