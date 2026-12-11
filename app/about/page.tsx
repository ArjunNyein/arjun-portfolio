import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import { ArrowUpRight, Download, Dumbbell, Sparkles, Utensils } from "lucide-react";
import { ApproachCards } from "@/components/approach-cards";
import styles from "./intro.module.css";
import { HeroBackground } from "@/components/home/hero-background";
import { profile } from "@/content/portfolio";

export const metadata = pageMetadata(
  "About Me",
  "Meet Arjun Nyein, a Computer Science student at UW–Parkside. Learn how he works and what he enjoys outside technology.",
  "/about",
);

function SoccerBall({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="m12 7 4.75 3.5L15 16H9l-1.75-5.5L12 7Zm0 0V2m4.75 8.5L21.5 9M15 16l2.9 4M9 16l-2.9 4m1.15-9.5L2.5 9" />
    </svg>
  );
}

const technologyGroups = [
  { title: "Languages", tools: ["Java", "Python", "TypeScript", "JavaScript", "SQL"] },
  { title: "Frameworks & Development", tools: ["React", "Next.js", "Spring Boot", "FastAPI"] },
  { title: "Databases", tools: ["PostgreSQL", "MongoDB", "Supabase"] },
  { title: "Data & Platforms", tools: ["Power BI", "Microsoft Fabric", "Excel"] },
  { title: "Tools & Testing", tools: ["Git", "GitHub", "Vitest"] },
];

export default function About() {
  return (
    <div className={styles.page}>
      <HeroBackground />
      <section className={styles.intro} aria-labelledby="about-introduction">
        <div className={styles.layout}>
          <div className={styles.copy}>
            <p className={styles.context}><span aria-hidden="true" /> COMPUTER SCIENCE · UW–PARKSIDE</p>
            <h1 id="about-introduction">Curious by nature.<br /><span>Practical by design.</span></h1>
            <div className={styles.prose}>
              <p>I’m naturally curious about how things work and how they can be improved. I enjoy breaking down problems, exploring different approaches, and understanding what happens beneath the surface.</p>
              <p>What I find most rewarding is taking an idea and turning it into something practical — something that solves a problem or makes a process easier.</p>
            </div>
            <ul className={styles.traits} aria-label="How I approach things">
              {["Curiosity", "Problem-solving", "Experimentation", "Continuous learning"].map((trait) => <li key={trait}>{trait}</li>)}
            </ul>
            <div className={styles.links}>
              <a href={profile.resume} download className="inline-link"><Download size={16} aria-hidden="true" /> Download résumé</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Connect on LinkedIn (opens in a new tab)" className="inline-link"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.02 18.75H5.07V9.2h2.95v9.55ZM6.55 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.2 10.85H15.8V14.1c0-1.1-.02-2.53-1.54-2.53-1.54 0-1.78 1.2-1.78 2.45v4.73H9.53V9.2h2.83v1.31h.04a3.1 3.1 0 0 1 2.8-1.54c3 0 3.55 1.97 3.55 4.53v5.25Z" />
                  </svg> Connect on LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
            <p className={styles.education}>Graduating {profile.graduation} · GPA {profile.gpa}</p>
          </div>
          <div className={styles.portrait}>
            <svg className={styles.connections} viewBox="0 0 440 500" fill="none" aria-hidden="true">
              <path d="M300 14h80l32 32v82M14 352v92l34 34h89" />
              <path d="M342 14v28h37M14 402h28v42" />
              <circle cx="300" cy="14" r="3" /><circle cx="412" cy="128" r="3" />
              <circle cx="137" cy="478" r="3" />
            </svg>
            <div className={styles.photo}>
              <Image src="/arjun-nyein.webp" alt="Arjun Nyein" fill preload sizes="(min-width: 768px) 416px, (min-width: 420px) 360px, calc(100vw - 64px)" className="object-cover object-[center_32%]" />
            </div>
            <span className={styles.frameCorner} aria-hidden="true" />
          </div>
        </div>
      </section>
      <section className={styles.approach} aria-labelledby="approach">
        <div className="shell py-11 sm:py-16">
        <h2 id="approach" className="text-[32px] sm:text-[42px]">A little about how I work</h2>
        <p className="mt-3 text-muted">Understand the problem first. Writing code immediately is tempting, but usually expensive.</p>
        <ApproachCards />
        </div>
      </section>
      <section className={styles.outside} aria-labelledby="outside">
        <div className="shell grid items-center gap-5 py-8 sm:grid-cols-[1fr_auto]">
          <div>
            <p className={styles.lifeLabel}>LIFE OUTSIDE THE SCREEN</p>
            <h2 id="outside" className="text-2xl">Away from the keyboard</h2>
            <p className="mt-2">I'm a bit of a gym rat 💪, love soccer ❤️, and enjoy experimenting in the kitchen. Some meals turn out great; others remind me why takeout exists. 😅</p>
          </div>
          <div className="flex flex-wrap gap-2.5" aria-hidden="true">
            {[{ icon: Dumbbell, label: "Gym" }, { icon: SoccerBall, label: "Soccer" }, { icon: Utensils, label: "Cooking" }].map(({ icon: Icon, label }) => (
              <div key={label} className="hobby-tile grid min-w-20 justify-items-center gap-2 rounded-xl border border-amber/40 bg-white/65 px-3 py-3 text-xs font-semibold text-ink">
                <Icon className="text-teal" size={22} />{label}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className={styles.toolbox} aria-labelledby="toolbox">
        <div className="shell py-11 sm:py-16">
        <h2 id="toolbox" className="text-[32px] sm:text-[42px]">My toolbox</h2>
        <p className="mt-3 text-muted">The tools I put to work. Still no “fix everything” button.</p>
        <div className={styles.toolboxLayout}>
          <div className={styles.categories}>
            {technologyGroups.map(({ title, tools }) => (
              <div key={title} className={styles.category}>
                <h3>{title}</h3>
                <ul aria-label={title}>
                  {tools.map((tool) => <li key={tool} className="tag text-sm">{tool}</li>)}
                </ul>
              </div>
            ))}
          </div>
        <div className={styles.aiPanel}>
          <Sparkles className="mt-0.5 shrink-0 text-teal" size={20} aria-hidden="true" />
          <div><h3 className="text-lg">AI-assisted development</h3><p className="mt-1 text-sm text-muted">I use AI tools like ChatGPT, Codex, Claude, and Microsoft Copilot to explore ideas, plan solutions, understand unfamiliar concepts, and work through code. They help me implement features, troubleshoot issues, and refine applications. I guide the process, review the changes, understand the underlying logic, and test the results myself.</p></div>
        </div>
        </div>
        </div>
      </section>
    </div>
  );
}
