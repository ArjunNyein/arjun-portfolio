import { pageMetadata } from "@/lib/metadata";
import { ProjectArrival } from "@/components/project-arrival";
import { ProjectCard } from "@/components/project-card";
import { HeroBackground } from "@/components/home/hero-background";
import { GasPreview } from "@/components/home/gas-preview";
import styles from "./selected.module.css";
import { projects } from "@/content/portfolio";

export const metadata = pageMetadata(
  "Technical Projects",
  "Selected applications across compliance workflows, interactive education, and degree planning.",
  "/projects",
);

export default function Projects() {
  return (
    <div className={styles.page}>
      <HeroBackground />
      <ProjectArrival />
      <section className={styles.introduction} aria-labelledby="projects-title">
        <div className="shell section-pad space-y-2.5">
          <p className="eyebrow">Technical projects</p>
          <h1 id="projects-title" className="max-w-[790px] text-[clamp(2.25rem,5vw,3.3125rem)]">What I’ve <span>built.</span></h1>
          <p className="max-w-[790px] sm:text-[17px]">Selected work across enterprise workflows, interactive learning, and academic planning.</p>
        </div>
      </section>
      <div className={`shell section-pad ${styles.groups}`}>
        <p className="text-muted">Some started with a plan. Others started with “I wonder if this would work.”</p>
        <section aria-labelledby="professional-projects">
          <div className={styles.groupHeading}><p className={styles.groupLabel}>01 / Applied in the real world</p><h2 id="professional-projects">Professional &amp; Industry Projects</h2></div>
          <div className={styles.projectGrid}>
            <ProjectCard project={projects.find(p=>p.id==='manufacturing-dashboard')!} index={0} featured metric={{value:'150+',label:'Employees served'}} />
        <article id="ethics-compliance" className={styles.compliance}>
          <div><p className={styles.eyebrow}>02 / Enterprise application · AI-assisted workflow</p><h2>Ethics &amp; Compliance Tracker</h2><p>Developed a Next.js and TypeScript frontend for submitting compliance requests, reviewing AI-generated suggestions, and tracking progress through approval workflows.</p><ul className={styles.tech}><li>Next.js</li><li>TypeScript</li></ul></div>
          <figure><figcaption>Suggestions support review; approvals remain a separate step.</figcaption><ol>{['Compliance request submissions', 'AI-assisted suggestions for review', 'Review and approval workflows', 'Progress tracking and dashboards'].map((label,index)=><li key={label}><span>0{index+1}</span>{label}</li>)}</ol></figure>
        </article>

            <ProjectCard project={projects.find(p=>p.id==='ip-threat-assessment')!} index={2} />
            <ProjectCard project={projects.find(p=>p.id==='haribo-reporting')!} index={3} caption="Three spreadsheets walked in. One organized report walked out." />
          </div>
        </section>
        <section aria-labelledby="academic-projects">
          <div className={styles.groupHeading}><p className={styles.groupLabel}>02 / Built through curiosity</p><h2 id="academic-projects">Academic &amp; Personal Creations</h2></div>
          <div className={styles.projectGrid}>
        <article id="gas-lab" className={styles.gas}>
          <div><p className={styles.eyebrow}>05 / Interactive chemistry laboratory</p><h2>Gas Lab</h2><p className={styles.status}>Selected for future classroom use</p><p>Developed as a creative project for a chemistry course, Gas Lab was selected by the professor for use in future classes. It gives students an interactive way to explore gas laws through simulations, live graphs, and quizzes.</p><a href="https://gaslab-chemistry.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-link">Step into Gas Lab ↗<span className="sr-only"> (opens in a new tab)</span></a></div>
          <div className={styles.simulation}><GasPreview /></div>
        </article>
        <div className={styles.grad}><ProjectCard project={projects.find(project=>project.id==='gradtracker')!} index={5} featured caption="Graduating shouldn’t require a degree in degree planning." /></div>
            <ProjectCard project={projects.find(p=>p.id==='lab-checkpoint-sign-off')!} index={6} caption="Less waiting. More coding." />
            <article id="professional-eportfolio" className={styles.eportfolio}>
              <div className={styles.eportfolioPreview} aria-label="Conceptual preview of the professional ePortfolio">
                <p>UWP 294 · E-Portfolio</p><strong>Arjun Nyein</strong><div>{['Elevator Pitch','Résumé','Selected Coursework','Professional Reflections'].map(label=><span key={label}>{label}</span>)}</div>
              </div>
              <div className={styles.eportfolioCopy}><p className={styles.eyebrow}>08 / Personal website / Academic project</p><h2>Professional ePortfolio</h2><p>Built a custom professional ePortfolio for a university course, bringing together my elevator pitch, résumé, selected coursework, and professional reflections in one interactive website.</p><p className={styles.portfolioCaption}>Google Sites was an option. Naturally, I decided to build my own.</p><ul className={styles.tech}>{['Next.js','TypeScript','Tailwind CSS','Vercel'].map(tool=><li key={tool}>{tool}</li>)}</ul><a href="https://arjun-eportfolio.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-link">Explore my ePortfolio ↗<span className="sr-only"> (opens in a new tab)</span></a></div>
            </article>
          </div>
        </section>
      </div>
    </div>
  );
}
