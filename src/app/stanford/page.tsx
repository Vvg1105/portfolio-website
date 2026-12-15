import type { Metadata } from "next";
import Link from "next/link";
import Masthead from "@/components/Masthead";
import { stanfordProjects } from "@/lib/projectData";

export const metadata: Metadata = {
  title: "Stanford projects — Vansh Gadhia",
  description: "Coursework projects from Stanford, with reports.",
};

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
    </main>
  );
}
