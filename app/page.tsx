import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Braces, FlaskConical, Layers3, MoveUpRight, Sparkles } from "lucide-react";
import { ProjectArt } from "@/components/project-art";
import { ProjectPreview } from "@/components/project-preview";
import { HeroBackground } from "@/components/home/hero-background";
import { Workshop } from "@/components/home/workshop";
import { GasPreview } from "@/components/home/gas-preview";
import { projects } from "@/content/portfolio";
import styles from "./home.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <HeroBackground />
      <section className={styles.hero}>
        <div className={styles.wrap}>
          <div className={styles.heroGrid}>
            <div>
              <p className={styles.eyebrow}><span className={styles.dot} /> COMPUTER SCIENCE · SOFTWARE &amp; DATA</p>
              <h1 className={styles.title}>Hey, I’m <span className={styles.greetingName}>Arjun.<svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={styles.heroSmiley}>
                  <path d="M28 5C17 2 7 8 5 19c-3 12 4 22 15 24 12 2 23-5 24-17C46 16 39 7 30 6" />
                  <path d="m17 16-.4 3m13-3.4-.2 3.2M14 25c3.7 7.7 14 10.3 21 .9" />
                </svg></span><br /><span>I turn ideas into tools</span> people can <em>actually use.</em></h1>
              <p className={styles.intro}>Welcome to my little corner of the internet. I built this space to share my technical projects, professional experience, personal websites, and everything I’m creating along the way. A little more than what fits on my résumé.</p>
              <div className={styles.actions}>
                <a href="#selected-work" className={styles.primary}>Explore my work <ArrowDownRight size={18} aria-hidden="true" /></a>
                <Link href="/about" className={styles.secondary}>Get to know me <ArrowUpRight size={17} aria-hidden="true" /></Link>
              </div>
            </div>
            <Workshop />
          </div>
          <div className={styles.heroFoot}><span>A PERSONAL WORKSHOP, ALWAYS EVOLVING.</span><a className="text-cta" href="#selected-work">A few things I’ve made <span aria-hidden="true">↓</span></a></div>
        </div>
      </section>
      <section id="selected-work" className={styles.work} aria-labelledby="work-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}><div><p className={styles.eyebrow}>01 / OUT IN THE WORLD</p><h2 id="work-title">Ideas, put to work.</h2></div><p>Featured builds across software, data, and design.</p></div>
          <article className={styles.gasFeature}>
            <div className={styles.featureText}>
              <p className={styles.eyebrow}><FlaskConical size={16} aria-hidden="true" /> PERSONAL WEBSITE · INTERACTIVE LEARNING</p>
              <p className={styles.classroomStatus}><span aria-hidden="true" />Selected for future classroom use</p>
              <h3>Gas Lab<span className={styles.smallStar} aria-hidden="true">✳</span></h3>
              <p>Making gas laws interactive and easier to explore.</p>
              <p className={styles.description}>Developed as a creative project for a chemistry course, Gas Lab was selected by the professor for use in future classes. It gives students an interactive way to explore gas laws through simulations, live graphs, and quizzes.</p>
              <div className={styles.pills}><span>Simulate</span><span>Explore</span><span>Learn</span></div>
              <a href="https://gaslab-chemistry.vercel.app/" target="_blank" rel="noopener noreferrer" className={styles.featureLink}>Step into Gas Lab <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
            </div>
            <GasPreview />
          </article>
          <div className={styles.projectPair}>
            <article className={styles.dashboardFeature}>
              <div className={styles.projectMeta}><span>02 / BUILT FOR THE SHOP FLOOR</span><Layers3 size={20} aria-hidden="true" /></div>
              <ProjectArt id="manufacturing-dashboard" />
              <h3>Keeping the shop floor connected.</h3>
              <div className={styles.dashboardIdentity}><p className={styles.projectName}>Twin Disc Manufacturing Dashboard</p><div className={styles.impactMetric}><strong>150+</strong><span>Employees served</span></div></div>
              <p>An automatically updating production dashboard replacing manually refreshed Excel displays.</p>
              <Link href="/projects/manufacturing-dashboard" className={styles.featureLink}>Read the case study <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </article>
            <article className={styles.gradFeature}>
              <div className={styles.projectMeta}><span>03 / BUILT WITH A TEAM</span><Braces size={21} aria-hidden="true" /></div>
              <div className={styles.gradArt}><ProjectArt id="gradtracker" /></div>
              <h3>A clearer path<br />to graduation.</h3>
              <p className={styles.projectName}>GradTracker</p>
              <p>A full-stack degree planner. My contributions include admin tools, authentication flows, and automated frontend tests.</p>
              <ProjectPreview project={projects[2]} label="Explore GradTracker" />
            </article>
          </div>
          <Link href="/projects" className={styles.allProjects}>Explore all projects <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
      <section className={styles.explore} aria-labelledby="explore-title">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}><div><p className={styles.eyebrow}>02 / FOLLOW YOUR CURIOSITY</p><h2 id="explore-title">Pick a direction.</h2></div><span className={styles.handnote}>There’s more to explore.</span></div>
          <div className={styles.bento}>
            <Link href="/projects" className={styles.buildTile}><span className={styles.tileLabel}>TECHNICAL PROJECTS <MoveUpRight size={20} aria-hidden="true" /></span><Braces size={46} strokeWidth={1} aria-hidden="true" /><h3>Under the hood.</h3><p>Applications, automation, integrations, and the engineering behind them.</p><span className={styles.tileBottom}>Browse projects →</span></Link>
            <Link href="/experience" className={styles.experienceTile}><span className={styles.tileLabel}>WORK EXPERIENCE <MoveUpRight size={20} aria-hidden="true" /></span><h3>Learning by doing.</h3><p>From campus IT to manufacturing and software development.</p><span className={styles.tileBottom}>View experience →</span></Link>
            <a href="https://gaslab-chemistry.vercel.app/" target="_blank" rel="noopener noreferrer" className={styles.webTile} aria-label="Websites and personal creations — visit Gas Lab (opens in a new tab)"><span className={styles.tileLabel}>WEBSITES <MoveUpRight size={20} aria-hidden="true" /></span><h3>Made out of curiosity.</h3><p>Live websites, creative builds, and personal experiments.</p><span className={styles.tileBottom}>Visit Gas Lab ↗</span></a>
            <Link href="/about" className={styles.aboutTile}><span className={styles.tileLabel}>ABOUT ME <MoveUpRight size={20} aria-hidden="true" /></span><h3>Beyond the keyboard.</h3><p>Who I am, how I work, and what I enjoy.</p><span className={styles.tileBottom}>Get to know me →</span></Link>
            <div className={styles.nowTile}><span className={styles.tileLabel}><span className={styles.dot} /> CURRENTLY BUILDING</span><Sparkles size={25} aria-hidden="true" /><h3>Portfolio 2.0</h3><p>Making this website more personal, interactive, and useful.</p><span className={styles.tileBottom}>On the workbench</span></div>
          </div>
        </div>
      </section>
      <section className={styles.signoff}><div className={styles.wrap}><p className={styles.eyebrow}>THANKS FOR STOPPING BY</p><h2>Good things start<br />with a <em>conversation.</em></h2><p>Have a project, an opportunity, or a question?</p><a className={styles.primary} href="mailto:aungpyaenyein777@gmail.com">Say hello <ArrowUpRight size={18} aria-hidden="true" /></a></div></section>
    </div>
  );
}
