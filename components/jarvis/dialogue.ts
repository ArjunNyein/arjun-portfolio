import type { JarvisExpression } from "./jarvis-face";

export type PageContext = "home" | "about" | "experience" | "projects";
export type Dialogue = { id: string; text: string; expression: JarvisExpression };
const line = (id: string, text: string, expression: JarvisExpression = "thinking"): Dialogue => ({ id, text, expression });

export const signature = line("signature", "Hello, I am JARVIS. No, I don't have access to the Iron Man suit. I have asked.\n\nAnyway, welcome. Feel free to explore. I'll try not to judge your browsing decisions.", "happy");
export const welcomes: Record<PageContext, Dialogue> = {
  home: line("welcome-home", "Welcome to Arjun's corner of the internet. Everything is connected. I think. The human has asked me not to touch the wiring.", "happy"),
  about: line("welcome-about", "This is Arjun. He built the website, wrote the biography, and somehow delegated the introductions to me. Typical.", "happy"),
  experience: line("welcome-experience", "Actual workplaces, actual responsibilities, actual deadlines. Character development.", "thinking"),
  projects: line("welcome-projects", "Here are the human's projects. He built them. I provided moral support, which is difficult when you don't have hands.", "happy"),
};
export const pageDialogue: Record<PageContext, Dialogue[]> = {
  home: [
    line("home-nodes", "The four diagram nodes can be hovered, clicked, or explored with the keyboard. Those wires aren't just decoration.", "surprised"),
    line("home-introduction", "He turns ideas into tools people can actually use. I turn spare screen space into unsolicited commentary.", "happy"),
    line("home-colors", "The human spent an impressive amount of time choosing shades of teal. I was not consulted. Clearly."),
    line("home-work", "Gas Lab, a manufacturing dashboard, and GradTracker. Three projects, several technologies, and an alarming number of browser tabs.", "happy"),
    line("home-css", "I live in a website. The commute is excellent. The walls are mostly CSS.", "confused"),
  ],
  about: [
    line("about-human", "Arjun likes figuring out how things work. I prefer when he stops taking things apart before I lose my Wi-Fi.", "happy"),
    line("about-process", "Those cards are hiding extra details. Click one. It's the closest thing this website has to a secret compartment.", "surprised"),
    line("about-cooking", "Gym, soccer, and cooking. The human lifts heavy things, chases a ball, and occasionally creates reasons to order pizza.", "happy"),
    line("about-study", "He's studying Computer Science at UW–Parkside. Yes, he actually knows what a semicolon does. Usually."),
    line("about-curiosity", "He likes understanding what's under the hood. I prefer when the hood stays attached.", "confused"),
  ],
  experience: [
    line("experience-dashboard", "The manufacturing dashboard reached 150+ employees. That's 150+ people who can blame Arjun if it stops working. No pressure.", "happy"),
    line("experience-compliance", "The compliance tracker uses AI to suggest things, while humans approve them. Finally, a workplace where the robots know their place."),
    line("experience-haribo", "Three Excel files become one weekly report. Somewhere, an Excel spreadsheet just breathed a sigh of relief.", "happy"),
    line("experience-campus", "Four university roles. Apparently, the human saw one job and thought, 'I could use three more.'"),
    line("experience-deadlines", "Deadlines: the only notifications Arjun can't simply swipe away.", "annoyed"),
  ],
  projects: [
    line("projects-gas", "Gas Lab's volume slider changes pressure at constant temperature. Go ahead, try it. Fewer opportunities to break glassware.", "happy"),
    line("projects-dashboard", "Arjun's manufacturing dashboard served 150+ Twin Disc employees. Its case study explains how CSV data reaches the shop-floor display."),
    line("projects-grad", "GradTracker helps students keep track of their degree progress. Because apparently getting a degree wasn't complicated enough already.", "surprised"),
    line("projects-compliance", "The compliance tracker lets AI make suggestions while humans make decisions. I suggested giving myself a promotion. It was rejected."),
    line("projects-lab", "The lab checkpoint app uses WebSockets to keep student and instructor views in sync. Finally, two parties agreeing on something.", "happy"),
    line("projects-effort", "The human calls these side projects. I call them reasons I haven't had a quiet evening in months.", "confused"),
  ],
};
export const annoyed = [
  "I'm not a stress ball.",
  "Could you stop poking me?",
  "HR WILL HEAR ABOUT THIS. I am literally the only employee here.",
  "Have you considered using your mouse responsibly?",
  "This is a portfolio. Not a doorbell endurance test.",
];
export function contextFor(path: string): PageContext {
  return path.startsWith("/about") ? "about" : path.startsWith("/experience") ? "experience" : path.startsWith("/projects") ? "projects" : "home";
}
export function chooseDialogue(context: PageContext, recent: string[], random = Math.random): Dialogue {
  const fresh = pageDialogue[context].filter(item => !recent.includes(item.id));
  const pool = fresh.length ? fresh : pageDialogue[context].filter(item => item.id !== recent.at(-1));
  return pool[Math.floor(random() * pool.length)];
}
export type PokeState = { clicks: number[]; annoyedUntil: number; count: number };
export function recordPoke(state: PokeState, now: number): Dialogue | null {
  state.clicks = [...state.clicks.filter(time => now - time < 1800), now];
  if (now >= state.annoyedUntil && state.clicks.length < 4) return null;
  state.annoyedUntil = now + 3500;
  return line(`annoyed-${state.count}`, annoyed[state.count++ % annoyed.length], "annoyed");
}
