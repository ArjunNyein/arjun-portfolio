"use client";

import { useState } from "react";
import { Code2, Database, PenTool, ScanLine } from "lucide-react";
import styles from "@/app/home.module.css";

const nodes = [
  { name: "Development", icon: Code2, detail: "Building applications, interfaces, and integrations that solve real problems.", example: "Explore the technical projects", href: "/projects" },
  { name: "Data", icon: Database, detail: "Turning raw reporting data into clear dashboards and useful insights.", example: "See the manufacturing dashboard", href: "/projects/manufacturing-dashboard" },
  { name: "Design", icon: PenTool, detail: "Creating interfaces that feel intuitive, intentional, and enjoyable to use.", example: "Step inside Gas Lab", href: "https://gaslab-chemistry.vercel.app/" },
  { name: "Problem-solving", icon: ScanLine, detail: "Understanding how things work, finding what can be improved, and building better solutions.", example: "Explore my experience", href: "/experience" },
];

export function Workshop() {
  const [active, setActive] = useState(0);
  const selected = nodes[active];
  return (
    <div className={styles.workshop}>
      <div className={styles.boardLabel}><span>HOW MY WORK CONNECTS</span><span aria-hidden="true">FIG. 01</span></div>
      <div className={styles.network} data-node={active}>
        <svg viewBox="0 0 480 320" aria-hidden="true" className={styles.wires}>
          <path d="M100 65L240 160L380 65M100 255L240 160L380 255" />
          <circle cx="240" cy="160" r="73" strokeDasharray="3 7" />
          <path key={active} className={styles.signal} d={["M240 160L100 65", "M240 160L380 65", "M240 160L100 255", "M240 160L380 255"][active]} />
        </svg>
        <div className={styles.core} aria-hidden="true"><Code2 size={32} strokeWidth={1.6} /><small>ideas → execution</small></div>
        {nodes.map(({ name, icon: Icon }, index) => (
          <button key={name} type="button" aria-pressed={active === index} aria-controls="workshop-detail" onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)} className={styles.node}>
            <Icon size={19} aria-hidden="true" /><span>{name}</span>
          </button>
        ))}
      </div>
      <div id="workshop-detail" className={styles.nodeDetail}>
        <p>{selected.detail}</p>
        <a className="text-cta" href={selected.href} target={selected.href.startsWith("https:") ? "_blank" : undefined} rel={selected.href.startsWith("https:") ? "noopener noreferrer" : undefined}>{selected.example} <span aria-hidden="true">↗</span></a>
      </div>
      <p className={styles.boardHint}>Four interests. Plenty of overlap. <span>Hover, tap, or tab to explore.</span></p>
    </div>
  );
}
