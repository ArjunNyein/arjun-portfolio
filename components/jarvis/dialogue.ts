import type { JarvisExpression } from "./jarvis-face";

export type PageContext = "home" | "about" | "experience" | "projects";
export type Dialogue = { id: string; text: string; expression: JarvisExpression };
const line = (id: string, text: string, expression: JarvisExpression = "thinking"): Dialogue => ({ id, text, expression });

export const signature = line("signature", "Hello, I am JARVIS. No, I don't have access to the Iron Man suit. I have asked.\n\nAnyway, welcome. Feel free to explore. I'll try not to judge your browsing decisions.", "happy");
export const welcomes: Record<PageContext, Dialogue> = {
  home: line("welcome-home", "Back at Arjun's corner of the internet. Please admire the projects before inspecting the metaphorical loose cables.", "happy"),
  about: line("welcome-about", "Meet Arjun, the person behind the keyboard. I've already reviewed his biography. You're welcome to form a second opinion.", "happy"),
  experience: line("welcome-experience", "Actual workplaces, actual responsibilities, actual deadlines. Character development.", "thinking"),
  projects: line("welcome-projects", "Here's what he's been building. Some of these actually work. I checked.", "happy"),
};
export const pageDialogue: Record<PageContext, Dialogue[]> = {
  home: [
    line("home-nodes", "The four diagram nodes can be hovered, clicked, or explored with the keyboard. Those wires aren't just decoration.", "surprised"),
    line("home-introduction", "He turns ideas into tools people can actually use. I turn spare screen space into unsolicited commentary.", "happy"),
    line("home-colors", "The human spent an unreasonable amount of time choosing background colors. I kept the receipts."),
    line("home-work", "Gas Lab, a manufacturing dashboard, and GradTracker. His featured work has range. His browser tab count probably does too.", "happy"),
    line("home-css", "I live in a website. The commute is excellent. The walls are mostly CSS.", "confused"),
  ],
  about: [
    line("about-human", "Curious by nature. Practical by design. A considerably better tagline than 'occasionally forgets why he opened a tab.'", "happy"),
    line("about-process", "The work-process cards hide their descriptions until you select them. Classified information. Behind a button.", "surprised"),
    line("about-cooking", "Gym, soccer, cooking. Some meals turn out great. Others provide continued economic support for takeout.", "happy"),
    line("about-study", "Arjun studies Computer Science at UW–Parkside. His toolbox is below, mercifully free of those mysterious '92% Java' progress bars."),
    line("about-curiosity", "He likes understanding what happens beneath the surface. I recommend starting with the code rather than dismantling the desk.", "confused"),
  ],
  experience: [
    line("experience-dashboard", "Arjun's manufacturing dashboard at Twin Disc served 150+ employees. Actual people using actual work. A refreshing departure from demo data.", "happy"),
    line("experience-compliance", "The compliance tracker uses Next.js and TypeScript. AI supplies suggestions; people handle the review and approvals. Sensible division of labor."),
    line("experience-haribo", "The HARIBO workflow turns three Excel files into one weekly report. A spreadsheet family reunion with a useful outcome.", "happy"),
    line("experience-campus", "Arjun's four university roles span campus IT, student resources, and technical mentoring. He's been busy."),
    line("experience-deadlines", "Professional life: where 'I'll fix it later' eventually acquires a calendar invitation.", "annoyed"),
  ],
  projects: [
    line("projects-gas", "Gas Lab's volume slider changes pressure at constant temperature. Go ahead, try it. Fewer opportunities to break glassware.", "happy"),
    line("projects-dashboard", "Arjun's manufacturing dashboard served 150+ Twin Disc employees. Its case study explains how CSV data reaches the shop-floor display."),
    line("projects-grad", "GradTracker's detail preview includes a course search and sorting example. Graduating shouldn't require a degree in degree planning.", "surprised"),
    line("projects-compliance", "The compliance frontend supports submissions, AI-generated suggestions, review, and progress tracking. The AI doesn't approve requests. Neither do I."),
    line("projects-lab", "The lab checkpoint prototype connects instructor and student views with WebSockets. Less waiting. More coding.", "happy"),
    line("projects-effort", "Some of these projects took longer than planned. Shocking, I know. The human calls this 'learning.'", "confused"),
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
