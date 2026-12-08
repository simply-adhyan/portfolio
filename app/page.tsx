import Link from "next/link";
import { Download, Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { p, experience, projects, more, skills, certs, education, faqs, SITE } from "@/lib/data";
import ArchDiagram from "@/components/ArchDiagram";
import CopyEmail from "@/components/CopyEmail";
const ld = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Person", name: p.name, jobTitle: "Software Engineer, Java Backend Developer", url: SITE, email: p.email,
      address: { "@type": "PostalAddress", addressLocality: "Chennai", addressRegion: "Tamil Nadu", addressCountry: "IN" },
      sameAs: [p.linkedin, p.github], worksFor: { "@type": "Organization", name: "Tata Consultancy Services" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Kalinga Institute of Industrial Technology" },
      knowsAbout: ["Java", "Spring Boot", "PostgreSQL", "Apache Kafka", "REST APIs"] },
    { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};
const H2 = ({ children, id }: { children: React.ReactNode; id: string }) => <h2 id={id} className="mb-6 text-2xl font-bold tracking-tight">{children}</h2>;
export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section aria-labelledby="about" className="grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
        <div>
          <h1 id="about" className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Adhyan Agrawal</h1>
          <p className="mt-2 font-mono text-sm text-sig">Java Backend Developer · SDE-1 Backend</p>
          <p className="mt-5 max-w-prose text-mute">{p.summary}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="btn btn-primary" href="/Adhyan_Agrawal_Resume.pdf" download><Download size={16} />Download Resume (PDF)</a>
            <Link className="btn" href="/playground">Try the playground</Link>
          </div>
          <p className="mt-4 text-sm text-mute">{p.location}</p>
        </div>
        <ArchDiagram />
      </section>

      <section aria-labelledby="experience" className="py-10">
        <H2 id="experience">Experience</H2>
        <div className="space-y-6">
          {experience.map((e) => (
            <article key={e.org} className="rounded-xl border border-line bg-panel p-5">
              <h3 className="font-semibold">{e.title}, {e.org}</h3>
              <p className="font-mono text-xs text-mute">{e.when} · {e.where} · {e.context}</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-mute">{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            </article>))}
        </div>
        <p className="mt-4 text-sm text-mute">{education.degree}, {education.school} ({education.when}), CGPA {education.cgpa}</p>
      </section>

      <section aria-labelledby="projects" className="py-10">
        <H2 id="projects">Featured projects</H2>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((x) => (
            <article key={x.name} className="rounded-xl border border-line bg-panel p-5">
              <h3 className="font-semibold">{x.name}</h3>
              <div className="mt-2 flex flex-wrap gap-1.5">{x.stack.map((s) => <span key={s} className="tag">{s}</span>)}</div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-mute">{x.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              {x.href && <a className="btn mt-4" href={x.href} rel="noopener">GitHub<ArrowUpRight size={14} /></a>}
            </article>))}
        </div>
        <p className="mt-4 text-sm text-mute">Also on GitHub: {more.map((m) => `${m.name} (${m.stack})`).join(", ")}.</p>
      </section>

      <section aria-labelledby="skills" className="py-10">
        <H2 id="skills">Technical skills</H2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(skills).map(([k, v]) => (
            <div key={k} className="rounded-xl border border-line bg-panel p-4"><h3 className="mb-2 text-sm font-semibold">{k}</h3>
              <div className="flex flex-wrap gap-1.5">{v.map((s) => <span key={s} className="tag">{s}</span>)}</div></div>))}
        </div>
      </section>

      <section aria-labelledby="certs" className="py-10">
        <H2 id="certs">Certifications</H2>
        <div className="grid gap-4 md:grid-cols-3">
          {certs.map((c) => (<div key={c.issuer} className="rounded-xl border border-line bg-panel p-4"><h3 className="text-sm font-semibold">{c.issuer}</h3>
            <ul className="mt-2 space-y-1 text-sm text-mute">{c.items.map((i) => <li key={i}>{i}</li>)}</ul></div>))}
        </div>
      </section>

      <section aria-labelledby="faq" className="py-10">
        <H2 id="faq">Recruiter FAQ</H2>
        <dl className="space-y-4">{faqs.map((f) => (<div key={f.q}><dt className="font-semibold">{f.q}</dt><dd className="text-sm text-mute">{f.a}</dd></div>))}</dl>
      </section>

      <section aria-labelledby="contact" className="py-10 pb-20">
        <H2 id="contact">Contact</H2>
        <div className="flex flex-wrap gap-3">
          <CopyEmail email={p.email} />
          <a className="btn" href={`mailto:${p.email}`}><Mail size={16} />Send email</a>
          <a className="btn" href={p.linkedin} rel="noopener"><Linkedin size={16} />LinkedIn</a>
          <a className="btn" href={p.github} rel="noopener"><Github size={16} />GitHub</a>
        </div>
        <p className="mt-3 text-sm text-mute">{p.phone}</p>
      </section>
    </main>
  );
}
