import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight, ArrowUpRight, Download, Linkedin, Mail, MapPin } from 'lucide-react';

const info = {
  name: 'Preyan Mehta',
  role: 'Architect → Creative Generalist',
  location: 'Bengaluru, India',
  email: 'preyanmehta.edu@gmail.com',
  phone: '+91-9638144398',
  linkedin: 'https://www.linkedin.com/in/preyanmehta',
  resume: '/PreyanMehta_TeachingResume_May2025.pdf',
  tagline: 'I design learning, products and stories at the intersection of Spatial Design × AI × Media.',
  highlights: [
    'Mentored 5000+ students across 3 continents',
    '5+ research papers, 35+ workshops, 1 book',
    'Launched 5+ SaaS experiments; Product Hunt feature',
    'Blend of AEC, Product, and AI workflows',
  ],
  focusBadges: ['Product Design','UX / UI','AI-Augmented Workflows','Design Education','Spatial / AEC','Interactive Media'],
};

const publications = [
  { title: 'Democratically Smart World — from neighbourhoods to the World', href: 'https://bit.ly/demoSmartWorld' },
  { title: 'Theory of Mutation for Spatial Design Education', href: 'https://bit.ly/mutationSpatialDesign' },
  { title: 'Democratically Adaptive Design Education', href: 'https://bit.ly/demoAdaptiveDesign' },
  { title: 'Juxtapositioning Metaverse over City fabric using Kevin Lynch’s PENDL theory', href: 'https://bit.ly/JuxtapositioningMetaverse' },
  { title: 'Client brief to 3D Printed Construction — an AI integrated Architectural Workflow', href: 'https://bit.ly/brief2construction' },
];
const writings = publications.map(p => ({ ...p }));

const experience = [
  { role: 'Freelance Instructor & Educator', org: 'Preyan Mehta Labs', period: '2024 – 2025', bullets: [
    'Workshops: AI in Design & AEC, Metaverse, Blender, Light Design, Animation.',
    'Partnered with Parul University, CEPT (SWS), MIT Pune, AnantU, UID, LJ University.', ], },
  { role: 'Creative Generalist, Director & Futurist', org: 'Preyan Mehta Labs', period: '2013 – Present', bullets: [
    'Built a versatile design-research studio spanning AI/ML, Spatial Design, and media.',
    'Launched 5+ SaaS products; 1M+ impressions; 30% YoY growth over a decade.', ], },
  { role: 'Chief Solution Strategist', org: 'Renderpub', period: '2022 – 2023', bullets: [
    'Shipped a unified brand identity in 7 days; +12% social growth in 6 months.',
    'Strategy for acquisition, retention, and sustainable growth.', ], },
  { role: 'Assistant Professor / Lecturer', org: 'SSIU, APIED, HNGU, Indus', period: '2017 – 2022', bullets: [
    '+34% student engagement via gamification & tech; +12% outcomes via exam redesign.',
    '+3 NPRS improvement in course perception using cognitive/constructivist methods.', ], },
];

const skills = [
  { title: 'Industry', items: ['Creative Direction','Design Thinking','Problem Solving','Parametric & Generative Modeling','System Design','Curriculum & Instruction Design'] },
  { title: 'AI', items: ['AI Augmented Design','Prompt Engineering','Automation (n8n/MCP)','RAG + GenAI for AEC','ComfyUI & Image/Video Gen'] },
  { title: 'Software', items: ['Figma / Adobe','Blender / Unreal / Unity','AutoCAD / Revit / Rhino','Webflow / Framer','Notion / Trello / Miro'] },
];

const projects = [
  { slug: 'vadio', title: 'Vadio — Live TV for Brands', caption: 'Product • Streaming • MVP', tags: ['Product','Streaming','MVP'],
    summary: 'Concept-to-MVP: a live video platform enabling brands to stream shoppable content to consumers.', cover: null, href: '#', cta: { label: 'Read case study', href: '#' }, },
  { slug: 'ai-aug-arch', title: 'AI‑Augmented Architectural Design Workshop', caption: 'Learning Product • AI • Interactive', tags: ['Learning Product','AI','Interactive'],
    summary: 'Web exercises + n8n + Sheets; gamified learning with leaderboards and auto‑scoring.', cover: null, href: '#', cta: { label: 'See workshop system', href: '#' }, },
  { slug: 'blender-agentic', title: 'Blender UI/UX — Agentic AEC Tools', caption: 'UX • Automation • AEC', tags: ['UX','Automation','AEC'],
    summary: 'Agentic toolchains from prompts → procedural geometry.', cover: null, href: '#', cta: { label: 'Explore flows', href: '#' }, },
];

const Container = ({ children, className = '' }) => (
  <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

function BackgroundHue() {
  return (
    <motion.div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <motion.div className="absolute -left-10 top-10 h-72 w-72 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-400/20 blur-3xl"
        animate={{ x: [0, 20, -10, 0], y: [0, -10, 10, 0], opacity: [0.25, 0.4, 0.3] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div className="absolute bottom-10 -right-10 h-80 w-80 rounded-full bg-gradient-to-br from-fuchsia-500/15 to-rose-400/15 blur-3xl"
        animate={{ x: [0, -15, 10, 0], y: [0, 12, -8, 0], opacity: [0.2, 0.35, 0.25] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }} />
    </motion.div>
  );
}

const rand = (min, max) => Math.random() * (max - min) + min;
function MeshGradient() {
  const delays = React.useMemo(() => [0, 0.3, 0.6], []);
  const scales = React.useMemo(() => [rand(0.9, 1.2), rand(0.9, 1.2), rand(0.9, 1.2)], []);
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 opacity-60" aria-hidden>
      {[0, 1, 2].map((i) => (
        <motion.div key={i}
          className={'blob absolute rounded-full blur-3xl ' + (i === 0
            ? 'h-72 w-72 bg-gradient-to-br from-indigo-500/40 to-sky-400/40 top-10 left-10'
            : i === 1
            ? 'h-80 w-80 bg-gradient-to-br from-fuchsia-500/30 to-rose-400/30 bottom-20 right-10'
            : 'h-64 w-64 bg-gradient-to-br from-emerald-400/30 to-cyan-400/30 top-1/3 right-1/4')}
          initial={{ x: 0, y: 0, scale: 1, opacity: 0.5 }}
          animate={{ x: [0, rand(-40, 40), 0], y: [0, rand(-30, 30), 0], scale: [1, scales[i], 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 12, delay: delays[i], repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }} />
      ))}
    </div>
  );
}

function Diagnostics() {
  useEffect(() => {
    console.group('Portfolio Diagnostics');
    try {
      console.assert(info.name && info.email, 'info must include name/email');
      console.assert(/^https?:\/\//.test(info.linkedin), 'LinkedIn must be a URL');
      console.assert(info.resume.endsWith('.pdf'), 'resume should be a PDF path');
      console.assert(Array.isArray(projects) && projects.length >= 3, '>=3 projects expected');
      const slugs = new Set(projects.map((p) => p.slug));
      console.assert(slugs.size === projects.length, 'project slugs must be unique');
      console.assert(Array.isArray(publications) && publications.length >= 5, '>=5 publications expected');
      console.assert(Array.isArray(writings) && writings.length >= 5, '>=5 writings expected');
      console.log('Diagnostics complete ✅');
    } catch (e) {
      console.error('Diagnostics error:', e);
    } finally {
      console.groupEnd();
    }
  }, []);
  return null;
}

function Header({ mode, setMode }) {
  return (
    <header className="sticky top-0 z-20 border-b border-token/60 bg-[rgb(var(--bg))/0.7] backdrop-blur supports-[backdrop-filter]:bg-[rgb(var(--bg))/0.6]">
      <Container className="flex h-14 items-center justify-between">
        <a href="#top" className="text-sm font-medium tracking-tight opacity-90 hover:opacity-100">{info.name}</a>
        <div className="flex items-center gap-4">
          <nav className="hidden items-center gap-6 text-sm md:flex">
            <a href="#work" className="opacity-80 transition-opacity hover:opacity-100">Work</a>
            <a href="#about" className="opacity-80 transition-opacity hover:opacity-100">About</a>
            <a href="#writing" className="opacity-80 transition-opacity hover:opacity-100">Writing</a>
            <a href="#contact" className="opacity-80 transition-opacity hover:opacity-100">Contact</a>
          </nav>
          <div className="flex items-center gap-1 rounded-full border px-1 py-1 text-xs">
            <button onClick={() => setMode('expressive')} className={`rounded-full px-2 py-1 ${mode === 'expressive' ? 'bg-[rgb(var(--fg))] text-[rgb(var(--bg))]' : 'opacity-70 hover:opacity-100'}`} aria-pressed={mode === 'expressive'}>Expressive</button>
            <button onClick={() => setMode('minimal')} className={`rounded-full px-2 py-1 ${mode === 'minimal' ? 'bg-[rgb(var(--fg))] text-[rgb(var(--bg))]' : 'opacity-70 hover:opacity-100'}`} aria-pressed={mode === 'minimal'}>Minimal</button>
            <ArrowLeftRight className="ml-1 h-4 w-4 opacity-70" />
          </div>
        </div>
      </Container>
    </header>
  );
}

function ExpressivePage() {
  return (
    <div className="relative">
      <MeshGradient />
      <Container className="pt-16 sm:pt-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="grid items-start gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground"><MapPin className="h-3.5 w-3.5" /> {info.location}</div>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Architect → <span className="text-muted-foreground">Creative Generalist</span></h1>
            <p className="mt-4 max-w-2xl text-base text-muted-foreground">{info.tagline}</p>
            <div className="mt-4 flex flex-wrap gap-2">{info.focusBadges.map((b) => (<span key={b} className="rounded-full border px-2 py-1 text-xs">{b}</span>))}</div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#work" className="inline-flex items-center rounded-md bg-[rgb(var(--fg))] px-4 py-2 text-sm font-medium text-[rgb(var(--bg))]"><span>See selected work</span><ArrowUpRight className="ml-2 h-4 w-4" /></a>
              <a href={info.resume} download className="inline-flex items-center rounded-md border px-4 py-2 text-sm"><Download className="mr-2 h-4 w-4" /> <span>Résumé</span></a>
            </div>
            <ul className="mt-6 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">{info.highlights.map((h) => (<li key={h} className="flex items-start gap-2"><span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-[rgb(var(--fg))/0.6]" />{h}</li>))}</ul>
          </div>
          <div className="relative md:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border">
              <div className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--bg))] via-transparent to-[rgb(var(--bg))]" />
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 800 1000">
                <defs><linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="currentColor" stopOpacity="0.1" /><stop offset="100%" stopColor="currentColor" stopOpacity="0.3" /></linearGradient></defs>
                <rect x="0" y="0" width="800" height="1000" fill="url(#grad)" />
                <g className="mix-blend-overlay opacity-60">{[...Array(60)].map((_, i) => (<circle key={i} cx={Math.random() * 800} cy={Math.random() * 1000} r={Math.random() * 4 + 1} />))}</g>
              </svg>
              <div className="absolute bottom-3 right-3 rounded-full bg-[rgb(var(--bg))/0.6] px-2 py-1 text-[10px] backdrop-blur">Add photo later</div>
            </div>
          </div>
        </motion.div>
      </Container>
      <section id="work" className="mt-20 scroll-mt-24">
        <Container>
          <div className="mb-8"><h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Products, systems & experiments</h2></div>
          <div className="grid gap-6 md:grid-cols-3">{projects.map((p) => (
            <div key={p.slug} className="group overflow-hidden rounded-xl border">
              <div className="px-5 pt-5">
                <div className="mb-2 flex flex-wrap gap-1">{p.tags.map((t) => (<span key={t} className="rounded-full border px-2 py-0.5 text-[11px]">{t}</span>))}</div>
                <h3 className="text-lg">{p.title}</h3>
              </div>
              <div className="px-5 pb-5">
                <p className="min-h-[60px] text-sm text-muted-foreground">{p.summary}</p>
                <div className="mt-4"><a href={p.cta.href} className="inline-flex items-center text-sm opacity-90 hover:opacity-100">{p.cta.label} <ArrowUpRight className="ml-1 h-4 w-4" /></a></div>
              </div>
            </div>))}</div>
        </Container>
      </section>
      <section id="about" className="mt-20 scroll-mt-24">
        <Container>
          <div className="mb-8"><h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Experience & capabilities</h2></div>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="space-y-6 md:col-span-2">{experience.map((x) => (
              <div key={x.role} className="rounded-2xl border p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="text-lg font-medium">{x.role}</h3><span className="text-xs text-muted-foreground">{x.period}</span></div>
                <div className="text-sm text-muted-foreground">{x.org}</div>
                <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">{x.bullets.map((b, i) => (<li key={i} className="flex items-start gap-2"><span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-[rgb(var(--fg))/0.6]" />{b}</li>))}</ul>
              </div>))}</div>
            <div className="space-y-6">{skills.map((s) => (
              <div key={s.title} className="rounded-2xl border">
                <div className="border-b px-5 py-4"><h3 className="text-base font-medium">{s.title}</h3></div>
                <div className="px-5 py-4 text-sm text-muted-foreground"><ul className="grid gap-1">{s.items.map((it) => (<li key={it} className="flex items-center gap-2"><span className="inline-block h-1.5 w-1.5 rounded-full bg-[rgb(var(--fg))/0.6]" /> {it}</li>))}</ul></div>
              </div>))}</div>
          </div>
        </Container>
      </section>
      <section id="contact" className="mt-20 mb-24 scroll-mt-24">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border md:col-span-2">
              <div className="border-b px-5 py-4"><h3 className="text-base font-medium">Available for remote‑first roles & collabs</h3></div>
              <div className="px-5 py-4">
                <p className="text-sm text-muted-foreground">Product Design · AI‑Augmented AEC · Learning Products · Interactive Media</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a href={`mailto:${info.email}`} className="inline-flex items-center rounded-md bg-[rgb(var(--fg))] px-4 py-2 text-sm font-medium text-[rgb(var(--bg))]">Email me</a>
                  <a href={info.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-md border px-4 py-2 text-sm">Connect on LinkedIn</a>
                </div>
              </div>
            </div>
            <div className="rounded-xl border">
              <div className="border-b px-5 py-4"><h3 className="text-base font-medium">Quick facts</h3></div>
              <div className="px-5 py-4 text-sm text-muted-foreground"><ul className="grid gap-2"><li>10+ years across design, education, research</li><li>Based in Bengaluru (open to relocate remote)</li><li>Phone: {info.phone}</li></ul></div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

function ProjectTile({ item }) {
  return (
    <a href={item.href} className="group block">
      <div className="overflow-hidden rounded-xl border border-token/70 transition-colors group-hover:border-[rgb(var(--fg))/0.5]">
        <div className="relative aspect-[16/10] w-full bg-[rgb(var(--muted))/0.08]">
          {item.cover ? (<img src={item.cover} alt="" className="h-full w-full object-cover" />) : (<div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">Add cover</div>)}
          <motion.div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgb(var(--bg))/0.7] to-transparent opacity-0" initial={false} whileHover={{ opacity: 1 }} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4">
            <div className="flex items-baseline justify-between">
              <h3 className="text-base font-medium leading-tight">{item.title}</h3>
              <span className="text-[11px] uppercase tracking-wide text-muted-foreground">{item.caption}</span>
            </div>
          </div>
        </div>
        <div className="p-4 text-sm text-muted-foreground">{item.summary}</div>
      </div>
    </a>
  );
}

function MinimalPage() {
  return (
    <div className="relative">
      <BackgroundHue />
      <Container className="py-16 sm:py-24">
        <div className="max-w-3xl">
          <p className="mb-2 text-sm text-muted-foreground">{info.role}</p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{info.name}</h1>
          <p className="mt-4 text-base text-muted-foreground">{info.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#work" className="inline-flex items-center rounded-md bg-[rgb(var(--fg))] px-4 py-2 text-sm font-medium text-[rgb(var(--bg))]"><span>View work</span><ArrowUpRight className="ml-2 h-4 w-4" /></a>
            <a href={info.resume} download className="inline-flex items-center rounded-md border px-4 py-2 text-sm"><Download className="mr-2 h-4 w-4" /> <span>Résumé</span></a>
          </div>
        </div>
      </Container>
      <section id="work" className="scroll-mt-24">
        <Container>
          <div className="mb-6 flex items-center justify-between"><h2 className="text-xl font-medium">Selected Work</h2><span className="text-xs text-muted-foreground">{projects.length} projects</span></div>
          <div className="grid gap-6 md:grid-cols-2">{projects.map((p) => (<ProjectTile key={p.slug} item={p} />))}</div>
        </Container>
      </section>
      <section id="about" className="scroll-mt-24">
        <Container className="mt-20 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="text-xl font-medium">About</h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">
              I’m an architect turned creative generalist with 10+ years across design, education, and research. I combine
              spatial thinking with AI‑augmented workflows to build learning products, interactive media, and useful systems.
              I’ve mentored 5000+ students and published 5+ papers on design × tech.
            </p>
          </div>
          <div className="md:col-span-5">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl border p-4"><div className="text-xs text-muted-foreground">Location</div><div>{info.location}</div></div>
              <div className="rounded-xl border p-4"><div className="text-xs text-muted-foreground">LinkedIn</div><a className="underline-offset-4 hover:underline" href={info.linkedin} target="_blank" rel="noreferrer">/in/preyanmehta</a></div>
              <div className="rounded-xl border p-4"><div className="text-xs text-muted-foreground">Email</div><a className="underline-offset-4 hover:underline" href={`mailto:${info.email}`}>{info.email}</a></div>
              <div className="rounded-xl border p-4"><div className="text-xs text-muted-foreground">Résumé</div><a className="underline-offset-4 hover:underline" href={info.resume} download>Download PDF</a></div>
            </div>
          </div>
        </Container>
      </section>
      <section id="writing" className="scroll-mt-24">
        <Container className="mt-20">
          <h2 className="text-xl font-medium">Writing</h2>
          <ul className="mt-6 divide-y">{writings.map((w) => (<li key={w.title} className="py-3 text-sm"><a href={w.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">{w.title} <ArrowUpRight className="h-3.5 w-3.5" /></a></li>))}</ul>
        </Container>
      </section>
      <section id="contact" className="scroll-mt-24">
        <Container className="mt-20 mb-24">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div><h2 className="text-xl font-medium">Contact</h2><p className="mt-2 text-sm text-muted-foreground">Open to remote‑first roles, collaborations, and workshops.</p></div>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${info.email}`} className="inline-flex items-center rounded-md bg-[rgb(var(--fg))] px-4 py-2 text-sm font-medium text-[rgb(var(--bg))]"><Mail className="mr-2 h-4 w-4"/> Email</a>
              <a href={info.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-md border px-4 py-2 text-sm">LinkedIn</a>
              <a href={info.resume} download className="inline-flex items-center rounded-md px-4 py-2 text-sm opacity-80 hover:opacity-100"><Download className="mr-2 h-4 w-4"/> Résumé</a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

export default function Portfolio() {
  const [mode, setMode] = useState('expressive');
  useEffect(() => { console.log(`Mode switched to: ${mode}`); }, [mode]);
  return (
    <div id="top" className="relative min-h-screen">
      <Diagnostics />
      <Header mode={mode} setMode={setMode} />
      {mode === 'expressive' ? <ExpressivePage /> : <MinimalPage />}
      <footer className="border-t py-8 text-center text-xs text-muted-foreground">
        <Container>
          <div className="flex flex-col items-center justify-between gap-2 sm:flex-row sm:justify-between">
            <span>© {new Date().getFullYear()} {info.name}</span>
            <div className="flex items-center gap-4">
              <a href={info.linkedin} className="inline-flex items-center gap-1">LinkedIn</a>
              <a href={`mailto:${info.email}`} className="inline-flex items-center gap-1">Email</a>
              <a href={info.resume} download className="inline-flex items-center gap-1">Résumé</a>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
}
