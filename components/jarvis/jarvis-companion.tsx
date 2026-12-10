"use client";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { JarvisFace, type JarvisExpression } from "./jarvis-face";
import { chooseDialogue, contextFor, recordPoke, signature, welcomes, type Dialogue, type PokeState } from "./dialogue";
import { readMemory, writeMemory } from "./companion-memory";
import styles from "./jarvis.module.css";

const idle: JarvisExpression[] = ["neutral", "thinking", "happy", "confused", "identity", "sleeping"];
export function JarvisCompanion() {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [expression, setExpression] = useState<JarvisExpression>("neutral");
  const [message, setMessage] = useState<Dialogue | null>(null);
  const [closing, setClosing] = useState(false);
  const robot = useRef<HTMLButtonElement>(null);
  const restore = useRef<HTMLButtonElement>(null);
  const lastWelcome = useRef<string | null>(null);
  const recent = useRef<string[]>([]);
  const pokes = useRef<PokeState>({ clicks: [], annoyedUntil: 0, count: 0 });
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const exitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clearTimers = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    if (exitTimer.current) clearTimeout(exitTimer.current);
  }, []);
  const dismiss = useCallback((focus = false) => {
    clearTimers();
    setClosing(true);
    exitTimer.current = setTimeout(() => {
      setMessage(null);
      setClosing(false);
      setExpression("neutral");
    }, 160);
    if (focus) robot.current?.focus();
  }, [clearTimers]);
  const show = useCallback((line: Dialogue) => {
    clearTimers();
    setClosing(false);
    setMessage(line);
    setExpression(line.expression);
    recent.current = [...recent.current.slice(-2), line.id];
    timer.current = setTimeout(() => dismiss(), 15000);
  }, [clearTimers, dismiss]);

  useEffect(() => {
    setHidden(readMemory().hidden);
    setReady(true);
    return clearTimers;
  }, [clearTimers]);
  useEffect(() => {
    if (!ready || hidden || lastWelcome.current === pathname) return;
    clearTimers();
    setMessage(null);
    setClosing(false);
    // Cleanup cancels React's development effect replay and fast route changes.
    const welcomeTimer = setTimeout(() => {
      // This ref survives internal navigation, but resets on a full page load.
      const firstWelcome = lastWelcome.current === null;
      lastWelcome.current = pathname;
      show(firstWelcome ? signature : welcomes[contextFor(pathname)]);
    }, 700);
    timer.current = welcomeTimer;
    return () => clearTimeout(welcomeTimer);
  }, [pathname, ready, hidden, clearTimers, show]);
  useEffect(() => {
    if (hidden || message) return;
    let step = 0;
    const id = setInterval(() => setExpression(idle[++step % idle.length]), 14000);
    return () => clearInterval(id);
  }, [hidden, message]);

  const speak = () => {
    const reaction = recordPoke(pokes.current, Date.now());
    show(reaction ?? chooseDialogue(contextFor(pathname), recent.current));
  };
  return <aside className={styles.companion} aria-label="JARVIS — The Uninvited Guide" onKeyDown={event => {
    if (event.key === "Escape" && message) { event.stopPropagation(); dismiss(true); }
  }}>
    {hidden ? <button ref={restore} className={styles.restore} aria-label="Restore JARVIS robot companion" onClick={() => {
      writeMemory({ ...readMemory(), hidden: false });
      setHidden(false);
      requestAnimationFrame(() => robot.current?.focus());
    }}>JARVIS ↗</button> : <>
      {message && <div className={styles.bubble} data-closing={closing || undefined}>
        <div className={styles.bubbleHeader}><span>JARVIS / THE UNINVITED GUIDE</span><button className={styles.close} aria-label="Dismiss JARVIS dialogue" onClick={() => dismiss(true)}>×</button></div>
        <p role="status" aria-live="polite" aria-atomic="true">{message.text}</p>
      </div>}
      <div className={styles.controls}>
        <button ref={robot} className={styles.robot} data-expression={expression} aria-label={`Talk to JARVIS. Current expression: ${expression}.`} aria-expanded={Boolean(message && !closing)} onClick={speak}><JarvisFace expression={expression} /></button>
        <button className={styles.hide} aria-label="Hide JARVIS robot companion" onClick={() => {
          clearTimers();
          setMessage(null);
          setHidden(true);
          writeMemory({ ...readMemory(), hidden: true });
          requestAnimationFrame(() => restore.current?.focus());
        }}>Hide JARVIS</button>
      </div>
    </>}
  </aside>;
}
