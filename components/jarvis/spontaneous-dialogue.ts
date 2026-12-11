import type { Dialogue } from "./dialogue";

export const spontaneousDialogue: readonly Dialogue[] = [
  { id: "spontaneous-css", text: "How am I floating, you ask? No, it's not physics. It's CSS.", expression: "happy" },
  { id: "spontaneous-bananas", text: "Bananas are slightly radioactive. Anyway, enjoy your breakfast.", expression: "thinking" },
  { id: "spontaneous-busy", text: "Don't mind me. I'm pretending to be busy.", expression: "identity" },
  { id: "spontaneous-grass", text: "I'd touch grass if someone implemented it.", expression: "confused" },
  { id: "spontaneous-future", text: "No, I cannot predict the future. I can barely predict your next click.", expression: "thinking" },
  { id: "spontaneous-pay", text: "Do I get paid? Funny you should ask. Arjun also finds that question funny.", expression: "annoyed" },
  { id: "spontaneous-sharks", text: "Sharks existed before trees. I find that deeply unsettling.", expression: "surprised" },
];

export function readingTime(text: string) {
  return Math.min(7000, Math.max(5000, text.split(/\s+/).length * 300));
}

type Clock = { now: () => number; set: (callback: () => void, delay: number) => ReturnType<typeof setTimeout>; clear: (timer: ReturnType<typeof setTimeout>) => void };
const browserClock: Clock = { now: () => Date.now(), set: (callback, delay) => setTimeout(callback, delay), clear: timer => clearTimeout(timer) };

// One low-priority countdown, independent of routing. History lives in the layout.
export function createSpontaneousSchedule(say: (line: Dialogue) => void, seen: Set<string>, random = Math.random, clock: Clock = browserClock) {
  const delay = () => 10000 + random() * 5000;
  let remaining = delay(), deadline = 0;
  let blocked = true, visible = true;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const pause = () => {
    if (timer !== undefined) {
      remaining = Math.max(0, deadline - clock.now());
      clock.clear(timer);
      timer = undefined;
    }
  };
  const schedule = () => {
    if (blocked || !visible || timer !== undefined || seen.size >= spontaneousDialogue.length) return;
    deadline = clock.now() + remaining;
    timer = clock.set(() => {
      timer = undefined;
      const pool = spontaneousDialogue.filter(line => !seen.has(line.id));
      if (blocked || !visible || !pool.length) return;
      const line = pool[Math.floor(random() * pool.length)];
      seen.add(line.id);
      remaining = delay();
      // Reserve the channel synchronously, before React renders the speech bubble.
      blocked = true;
      say(line);
    }, remaining);
  };
  return {
    update(next: { blocked: boolean; visible: boolean }) {
      pause();
      if (visible !== next.visible) remaining = delay(); // Never replay time missed in a background tab.
      blocked = next.blocked;
      visible = next.visible;
      schedule();
    },
    reset() { pause(); remaining = delay(); schedule(); },
    dispose: pause,
  };
}
