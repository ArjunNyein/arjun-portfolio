"use client";

import { useEffect, useRef } from "react";
import styles from "@/app/home.module.css";

const routes = [
  "M0 155H22L42 175V270L22 290H0",
  "M1110 0V24L1134 48H1280L1310 78H1440",
  "M1440 650H1416L1388 678V790L1360 818H1200",
];

export function HeroBackground() {
  const light = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = light.current;
    const hero = element?.parentElement?.parentElement;
    if (!element || !hero) return;
    const preference = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let current = { x: 0, y: 0 };
    let target = { x: 0, y: 0 };
    let visible = false;

    const render = () => {
      current.x += (target.x - current.x) * 0.14;
      current.y += (target.y - current.y) * 0.14;
      element.style.setProperty("--light-x", `${current.x}px`);
      element.style.setProperty("--light-y", `${current.y}px`);
      frame = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.5
        ? requestAnimationFrame(render)
        : 0;
    };
    const hide = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      visible = false;
      element.removeAttribute("data-active");
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const bounds = hero.getBoundingClientRect();
      target = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      if (!visible) {
        current = { ...target };
        visible = true;
        element.setAttribute("data-active", "");
      }
      if (!frame) frame = requestAnimationFrame(render);
    };
    const sync = () => {
      hide();
      hero.removeEventListener("pointermove", move);
      if (preference.matches) hero.addEventListener("pointermove", move, { passive: true });
    };
    sync();
    preference.addEventListener("change", sync);
    hero.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("resize", hide);
    return () => {
      hide();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", hide);
      preference.removeEventListener("change", sync);
      window.removeEventListener("blur", hide);
      window.removeEventListener("scroll", hide);
      window.removeEventListener("resize", hide);
    };
  }, []);

  return (
    <div className={styles.heroBackground} aria-hidden="true">
      <div className={styles.ambientLight} />
      <div className={styles.technicalGrid} />
      <svg className={styles.edgeCircuits} viewBox="0 0 1440 900" preserveAspectRatio="none" fill="none">
        {routes.map((route) => <g key={route}>
          <path d={route} />
          <path d={route} className={styles.circuitPulse} />
        </g>)}
        <g className={styles.circuitNodes}>
          <circle cx="42" cy="270" r="3" /><circle cx="1134" cy="48" r="3" />
          <circle cx="1280" cy="48" r="3" /><circle cx="1388" cy="790" r="3" />
          <circle cx="1200" cy="818" r="3" />
        </g>
      </svg>
      <div ref={light} className={styles.cursorLight} />
    </div>
  );
}
