import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Code2, Database, FileSpreadsheet, GraduationCap, Headset, MapPin, Network, ShieldCheck, UsersRound } from "lucide-react";
import { experience, type Role } from "@/content/portfolio";
import styles from "./experience.module.css";

export const metadata = pageMetadata("Work Experience", "Arjun Nyein’s work across Twin Disc, UW–Parkside campus technology and student support, and a HARIBO industry project.", "/experience");

function RoleHeading({ role }: { role: Role }) {
  return <div className={styles.roleHeading}><h3>{role.title}</h3><p>{role.dates}</p></div>;
}
function Workflow({ label, steps }: { label: string; steps: string[] }) {
  return <figure className={styles.workflow}><figcaption>{label}</figcaption><ol>{steps.map((step, i) => <li key={step}><span className={styles.flowIndex}>0{i + 1}</span><span>{step}</span>{i < steps.length - 1 && <ArrowRight size={18} aria-hidden="true" />}</li>)}</ol></figure>;
}
function Tools({ items }: { items: string[] }) {
  return <ul className={styles.tools} aria-label="Technologies and tools">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}
function Organization({ index }: { index: number }) {
  return <div className={styles.organization}><p className={styles.kicker}>0{index + 1} / {['Industry', 'Campus technology', 'Industry collaboration'][index]}</p><h2>{experience[index].employer}</h2><p className={styles.location}><MapPin size={14} aria-hidden="true" />{experience[index].location}</p></div>;
}
export default function Experience() {
  const internship = experience[0].roles[0];
  const reporting = experience[2].roles[0];
  const campusGroups = [
    { title: 'Technology Support', icon: Headset, roles: [experience[1].roles[0]] },
    { title: 'Campus Engagement', icon: Network, roles: [experience[1].roles[1]] },
    { title: 'Teaching & Mentorship', icon: GraduationCap, roles: experience[1].roles.slice(2) },
  ];
  return <div className={styles.page}>
    <h1 className="sr-only">Work experience</h1>
    <article id="twin-disc" className={styles.industrial}><div className="shell">
      <div className={styles.chapterTop}><Organization index={0} /><RoleHeading role={internship} /></div>
      <div className={styles.industrialVisual}><div className={styles.impact}><UsersRound size={28} aria-hidden="true" /><strong>150+</strong><span>Employees served</span></div><div className={styles.pipelines}><Workflow label="Manufacturing / live displays" steps={['CSV data', 'Internal web display', 'Shop-floor employees']} /><Workflow label="Reporting / migration & validation" steps={['QlikView', 'Validation', 'Power BI']} /></div></div>
      <section className={styles.compliance} aria-labelledby="compliance-title">
        <div><p className={styles.kicker}>Featured initiative · AI-assisted workflow</p><h3 id="compliance-title">Ethics &amp; Compliance Tracker</h3><p>{internship.highlights?.[2].description}</p><Tools items={['Next.js', 'TypeScript']} /></div>
        <div className={styles.complianceFlow}><Workflow label="Suggestions support review; approvals remain a separate step" steps={['Request submissions', 'AI-generated suggestions', 'Review and approvals', 'Progress tracking']} /></div>
      </section>
      <div className={styles.initiatives}>{internship.highlights?.filter((_, index) => index !== 2).map(({ title, description, href }, index) => {const Icon = [Database, ShieldCheck, Code2, Network][index]; return <section key={title}><div className={styles.moduleLabel}><Icon size={20} aria-hidden="true" /><span>0{index + 1} / Initiative</span></div><h3>{title}</h3><p>{description}</p>{href && <Link href={href} aria-label={`Explore ${title}`} className="inline-link">Explore project <ArrowUpRight size={14} aria-hidden="true" /></Link>}</section>;})}</div>
      <Tools items={['Next.js', 'TypeScript', 'Excel', 'Power BI', 'Microsoft Fabric']} />
    </div></article>
    <article id="parkside" className={styles.campus}><div className="shell"><Organization index={1} /><div className={styles.campusGroups}>{campusGroups.map(({ title, icon: Icon, roles }) => <section className={styles.campusGroup} key={title}><div className={styles.theme}><Icon size={22} aria-hidden="true" /><h3>{title}</h3></div><div className={styles.campusRoles}>{roles.map(role => <section key={role.title}><RoleHeading role={role} /><p className={styles.description}>{role.contributions.join(' ')}</p></section>)}</div></section>)}</div><Tools items={['Ivanti', 'Active Directory', 'Handshake', 'CommonSpot', 'Java']} /></div></article>
    <article id="haribo" className={styles.collaboration}><div className="shell"><Organization index={2} /><div className={styles.reportingLayout}><div><RoleHeading role={reporting} /><p className={styles.description}>{reporting.contributions.join(' ')}</p><p className={styles.reportMetric}><strong>~75%</strong> estimated reduction in report preparation time</p>{reporting.links?.map(({ label, href }) => <Link key={href} href={href} className="inline-link">{label}<ArrowUpRight size={14} aria-hidden="true" /></Link>)}<Tools items={['Java', 'Apache POI', 'Excel']} /></div><div className={styles.reportVisual}><div className={styles.sheets} aria-hidden="true">{[1,2,3].map(n=><div key={n}><FileSpreadsheet size={28}/><span>0{n}</span><i/><i/><i/></div>)}</div><Workflow label="Supply-chain reporting / consolidation" steps={['Raw Excel files', 'Java processing', 'Structured weekly report']} /><div className={styles.reportOutput} aria-hidden="true"><FileSpreadsheet size={24}/><span/><span/><span/><span/><span/><span/></div></div></div></div></article>
  </div>;
}
