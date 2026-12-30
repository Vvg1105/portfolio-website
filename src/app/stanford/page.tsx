import type { Metadata } from "next";
import Link from "next/link";
import Masthead from "@/components/Masthead";
import { stanfordProjects } from "@/lib/projectData";
import { currentQuarter, pastCourses } from "@/lib/coursework";

export const metadata: Metadata = {
  title: "Stanford — Vansh Gadhia",
  description: "Projects from Stanford classes, with reports, and coursework.",
};

const courseGroups = [
  { area: `This quarter (${currentQuarter.term})`, courses: currentQuarter.courses },
  ...pastCourses,
];

export default function StanfordPage() {
  return (
    <main className="wrap">
      <Masthead />

      <Link href="/" className="back">
        ← Back
      </Link>

      <h1 style={{ fontSize: "1.6rem", fontWeight: 700, margin: "0 0 1.5rem" }}>
        Stanford projects
      </h1>

      {stanfordProjects.map((p) => (
        <section className="course" key={p.reportUrl}>
          <h2>{p.name}</h2>
          <p className="meta">
            {p.course} · {p.date}
          </p>
          <p>{p.blurb}</p>
          <p>
            <a href={p.reportUrl} target="_blank" rel="noopener noreferrer">
              {p.reportLabel}
            </a>
          </p>
        </section>
      ))}

      <section id="coursework" className="coursework">
        <h2>Coursework</h2>
        {courseGroups.map((group) => (
          <div key={group.area}>
            <h3>{group.area}</h3>
            <ul>
              {group.courses.map((c) => (
                <li key={c.code}>
                  {c.title}
                  <span className="note"> — <span className="code">{c.code}</span></span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </main>
  );
}
