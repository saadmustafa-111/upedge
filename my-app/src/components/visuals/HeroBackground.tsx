"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function HeroBackground() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? resolvedTheme === "dark" : true;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {isDark ? (
        <>
          <div className="absolute inset-0" style={{ backgroundColor: "var(--luxe-navy)" }} />
          <div
            className="absolute inset-x-0 bottom-0 top-22 hidden bg-cover bg-top bg-no-repeat opacity-80 sm:block"
            style={{ backgroundImage: "url('/darkbg.png')" }}
          />
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-85 sm:hidden"
            style={{ backgroundImage: "url('/heromobiledark.png')" }}
          />
          <div
            className="absolute inset-x-0 top-0 h-36"
            style={{ background: "linear-gradient(to bottom, var(--luxe-navy) 0%, rgba(15,27,45,0.95) 60%, transparent 100%)" }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(circle at 50% 30%, var(--luxe-gold-soft), transparent 60%)" }}
          />
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(15,27,45,0.4)" }} />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-white" />
          <div
            className="absolute inset-x-0 bottom-0 top-22 hidden bg-cover bg-top bg-no-repeat sm:block"
            style={{ backgroundImage: "url('/HeroBackground.png')" }}
          />
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat sm:hidden"
            style={{ backgroundImage: "url('/heromobileLight.png')" }}
          />
          <div
            className="absolute inset-x-0 top-0 h-36"
            style={{ background: "linear-gradient(to bottom, #ffffff 0%, rgba(255,255,255,0.95) 60%, transparent 100%)" }}
          />
          <div className="absolute inset-0 bg-white/55 sm:bg-white/30" />
        </>
      )}
    </div>
  );
}
