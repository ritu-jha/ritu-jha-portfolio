import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Pipeline from "@/components/Pipeline";
import TiltCard from "@/components/TiltCard";
import Marquee from "@/components/Marquee";
import Magnetic from "@/components/Magnetic";
import { Reveal, SectionTitle } from "@/components/Reveal";
import {
  profile, about, featured, experience, earlier, projects, skills,
  education, certifications, publication, awards, afterWork,
} from "@/lib/data";

function Tag({ children }: { children: React.ReactNode }) {
  return <span className="rounded-md border border-line bg-ink/60 px-2.5 py-1 font-mono text-[11px] text-mist">{children}</span>;
}

export default function Home() {
  const marqueeItems = skills.flatMap((s) => s.items).slice(0, 34);

  return (
    <main className="relative overflow-x-clip">
      <Nav />
      <Hero />

      {/* ABOUT */}
      <section id="about" className="relative mx-auto max-w-6xl px-6 py-28">
        <SectionTitle index="01" title="About me" kicker="The short version" />
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 text-lg leading-relaxed text-mist">
            {about.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}><p>{p}</p></Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <TiltCard className="p-7">
              <div className="font-mono text-xs text-cyan">currently</div>
              <ul className="mt-4 space-y-4">
                {[
                  ["Building", "LLM inference control planes at Microsoft Azure AI"],
                  ["Focus", "GPU capacity, model serving, safe global rollout"],
                  ["Learning", "Agentic AI, RAG and LLM inference performance"],
                ].map(([k, v]) => (
                  <li key={k} className="flex gap-4">
                    <span className="w-24 shrink-0 font-mono text-xs uppercase tracking-wider text-mist/70 pt-1">{k}</span>
                    <span className="text-snow">{v}</span>
                  </li>
                ))}
              </ul>
            </TiltCard>
          </Reveal>
        </div>
      </section>

      {/* PIPELINE */}
      <section id="work" className="relative mx-auto max-w-6xl px-6 py-20">
        <SectionTitle index="02" title="How an LLM request reaches a GPU" kicker="Where my work fits" />
        <Reveal><Pipeline /></Reveal>
      </section>

      {/* FEATURED WORK */}
      <section className="relative mx-auto max-w-6xl px-6 py-20">
        <SectionTitle index="03" title="Featured work" kicker="Microsoft Azure AI" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.1}>
              <TiltCard className="flex h-full flex-col p-7">
                <div className="font-mono text-xs text-cyan">{f.tag}</div>
                <h3 className="mt-3 font-display text-xl font-semibold text-snow">{f.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{f.body}</p>
                <div className="mt-5 flex flex-wrap gap-2">{f.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="relative mx-auto max-w-6xl px-6 py-20">
        <SectionTitle index="04" title="Experience" kicker="7+ years" />
        <div className="relative">
          <div className="absolute left-[7px] top-2 h-full w-px bg-gradient-to-b from-cyan via-electric/50 to-transparent md:left-[11px]" />
          <div className="space-y-10">
            {experience.map((r, i) => (
              <Reveal key={r.title + r.dates} delay={0.05 * i}>
                <div className="relative pl-10 md:pl-14">
                  <span className="absolute left-0 top-2 flex h-4 w-4 items-center justify-center md:h-6 md:w-6">
                    <span className="absolute h-full w-full animate-ping rounded-full bg-cyan/30" />
                    <span className="relative h-3 w-3 rounded-full bg-cyan shadow-[0_0_12px_#5ee7ff] md:h-3.5 md:w-3.5" />
                  </span>
                  <div className="glass rounded-2xl p-6 transition hover:border-cyan/40">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-snow">
                        {r.title} <span className="text-cyan">@ {r.company}</span>
                      </h3>
                      <span className="font-mono text-xs text-mist">{r.dates} · {r.location}</span>
                    </div>
                    {r.team && <div className="mt-1 text-sm text-mist/80">{r.team}</div>}
                    <ul className="mt-4 space-y-2">
                      {r.points.map((p) => (
                        <li key={p} className="flex gap-3 text-sm leading-relaxed text-mist">
                          <span className="mt-1.5 text-cyan">▹</span><span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="mt-12">
          <div className="font-mono text-xs uppercase tracking-wider text-mist/70">Earlier</div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {earlier.map((e) => (
              <div key={e.company} className="glass rounded-xl p-5">
                <div className="font-display font-semibold text-snow">{e.company}</div>
                <div className="text-sm text-cyan">{e.title}</div>
                <div className="mt-2 text-xs text-mist">{e.note}</div>
                <div className="mt-2 font-mono text-[11px] text-mist/70">{e.dates}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="relative mx-auto max-w-6xl px-6 py-20">
        <SectionTitle index="05" title="Projects & research" kicker="AI/ML" />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.1}>
              <TiltCard className="h-full p-7">
                <span className="inline-block rounded-full bg-amber/10 px-3 py-1 font-mono text-[11px] text-amber">★ {p.badge}</span>
                <h3 className="mt-4 font-display text-xl font-semibold text-snow">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{p.body}</p>
                <div className="mt-5 flex flex-wrap gap-2">{p.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 font-mono text-sm text-cyan transition hover:text-snow">
                    View code on GitHub <span aria-hidden>↗</span>
                  </a>
                )}
              </TiltCard>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <div className="glass flex flex-col gap-3 rounded-2xl p-6 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="font-mono text-xs text-cyan">Publication</div>
              <div className="mt-1 font-display text-lg font-semibold text-snow">{publication.title}</div>
              <div className="text-sm text-mist">{publication.venue}</div>
            </div>
            <span className="text-4xl">📄</span>
          </div>
        </Reveal>
      </section>

      {/* SKILLS */}
      <section id="skills" className="relative py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionTitle index="06" title="Skills" kicker="Tools I reach for" />
        </div>
        <Marquee items={marqueeItems} />
        <div className="mx-auto mt-10 grid max-w-6xl gap-6 px-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => (
            <Reveal key={s.group} delay={(i % 3) * 0.08}>
              <div className="glass h-full rounded-2xl p-6">
                <div className="font-display font-semibold text-snow">{s.group}</div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((t) => (
                    <span key={t} className="rounded-md border border-line bg-ink/50 px-2.5 py-1 text-xs text-mist transition hover:border-cyan/60 hover:text-snow">{t}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EDUCATION / CERTS / AWARDS */}
      <section className="relative mx-auto max-w-6xl px-6 py-20">
        <SectionTitle index="07" title="Education & recognition" kicker="Credentials" />
        <div className="grid gap-6 lg:grid-cols-3">
          <Reveal>
            <div className="glass h-full rounded-2xl p-6">
              <div className="font-mono text-xs text-cyan">Education</div>
              {education.map((e) => (
                <div key={e.school} className="mt-4">
                  <div className="font-display font-semibold text-snow">{e.school}</div>
                  <div className="text-sm text-mist">{e.degree}</div>
                  <div className="font-mono text-xs text-mist/70">{e.detail} · {e.dates}</div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass h-full rounded-2xl p-6">
              <div className="font-mono text-xs text-cyan">Certifications</div>
              <ul className="mt-4 space-y-3">
                {certifications.map((c) => <li key={c} className="flex gap-3 text-sm text-mist"><span className="text-cyan">✓</span>{c}</li>)}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="glass h-full rounded-2xl p-6">
              <div className="font-mono text-xs text-cyan">Awards</div>
              <ul className="mt-4 space-y-3">
                {awards.map((a) => <li key={a} className="flex gap-3 text-sm text-mist"><span className="text-amber">★</span>{a}</li>)}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* AFTER WORK */}
      <section id="after-work" className="relative mx-auto max-w-6xl px-6 py-20">
        <SectionTitle title={afterWork.title} kicker="Outside of work" />
        <Reveal>
          <div className="mx-auto max-w-3xl">
            <TiltCard className="overflow-hidden p-2">
              <figure className="group relative overflow-hidden rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={afterWork.photo}
                  alt={`Ritu Jha at a ${afterWork.caption}`}
                  className="aspect-[4/3] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                <figcaption className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
                  <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-snow">
                    <span className="h-2 w-2 rounded-full bg-amber shadow-[0_0_10px_#f6b56b]" />
                    {afterWork.caption}
                  </span>
                </figcaption>
              </figure>
            </TiltCard>
          </div>
        </Reveal>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative mx-auto max-w-4xl px-6 py-32 text-center">
        <div className="absolute left-1/2 top-1/2 -z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 animate-drift rounded-full bg-electric/25 blur-[120px]" />
        <Reveal>
          <div className="text-sm font-medium text-cyan">Say hello</div>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-6xl">
            Let&apos;s build something <span className="text-gradient">that scales.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-mist">
            Always happy to talk about LLM inference, GPU efficiency and AI platform engineering. My inbox is always open.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="mt-10 flex flex-wrap justify-center gap-4">
          <Magnetic href={`mailto:${profile.email}`} className="rounded-xl bg-gradient-to-r from-electric to-royal px-8 py-4 font-semibold text-white shadow-[0_0_50px_-10px_rgba(77,124,255,0.9)]">
            Say hello
          </Magnetic>
          <Magnetic href={profile.linkedin} newTab className="rounded-xl border border-line bg-panel/60 px-8 py-4 font-semibold text-snow hover:border-cyan/60">LinkedIn</Magnetic>
          <Magnetic href={profile.github} newTab className="rounded-xl border border-line bg-panel/60 px-8 py-4 font-semibold text-snow hover:border-cyan/60">GitHub</Magnetic>
          <Magnetic href={profile.resume} newTab className="rounded-xl border border-line bg-panel/60 px-8 py-4 font-semibold text-snow hover:border-cyan/60">Resume</Magnetic>
        </Reveal>
      </section>

      <footer className="border-t border-line/60 py-8 text-center font-mono text-xs text-mist/70">
        © {new Date().getFullYear()} {profile.name} · Built with Next.js, Tailwind CSS & Framer Motion · Hosted on Vercel
      </footer>
    </main>
  );
}
