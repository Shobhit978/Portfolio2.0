"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Dock, Tip } from "@/components/magicui/dock";
import { DATA } from "@/data/resume";

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  const cls = "flex h-full w-full items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-foreground";
  return (
    <nav aria-label="Main" className="pointer-events-none fixed inset-x-0 bottom-4 z-50 px-2" style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}>
      <div className="pointer-events-auto mx-auto w-fit max-w-full">
        <Dock>
          {DATA.nav.map((n) => (
            <a key={n.label} href={n.href} aria-label={n.label} className={cls}
              target={n.external && !n.href.startsWith("mailto") ? "_blank" : undefined} rel={n.external ? "noopener noreferrer" : undefined}>
              <n.icon className="size-5" /><Tip label={n.label} />
            </a>
          ))}
          <button type="button" aria-label="Toggle theme" onClick={() => setTheme(dark ? "light" : "dark")} className={cls}>
            {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}<Tip label="Theme" />
          </button>
        </Dock>
      </div>
    </nav>
  );
}
