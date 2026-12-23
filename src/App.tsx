import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Copy,
  Check,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import {
  ABOUT_MARQUEE_ITEMS,
  EXPERIENCES,
  PROFILE,
  PROJECT_FILTERS,
  PROJECTS,
  THEMES,
  type ProjectCategory,
  type ProjectItem,
  type ThemeId,
} from './data/portfolio';
import { LogoMark } from './components/LogoMark';
import { RollText } from './components/RollText';
import { HeroCharacterSlot } from './components/HeroCharacterSlot';
import { ProjectVisual } from './components/ProjectVisual';
import { SkillsLanyardRail } from './components/SkillsLanyardRail';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactForm } from './components/ContactForm';
import { CricketStadiumStage } from './components/CricketStadiumStage';

export default function App() {
  const [theme, setTheme] = useState<ThemeId>(() => {
    try {
      const saved = localStorage.getItem('dinesh_portfolio_theme');
      if (saved === 'cobalt' || saved === 'gold' || saved === 'violet' || saved === 'midnight') {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'cobalt';
  });
  const [themeBurst, setThemeBurst] = useState<{
    key: number;
    x: number;
    y: number;
    color: string;
    ring: string;
  } | null>(null);
  const activeTheme = THEMES.find((t) => t.id === theme) ?? THEMES[0];
  const goldMode = theme === 'gold';

  const handleSelectTheme = (nextTheme: (typeof THEMES)[number], e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(rect.left + rect.width / 2);
    const y = Math.round(rect.top + rect.height / 2);
    const key = Date.now();
    setThemeBurst({ key, x, y, color: nextTheme.swatch, ring: nextTheme.ring });
    setTheme(nextTheme.id);
    window.setTimeout(() => {
      setThemeBurst((cur) => (cur?.key === key ? null : cur));
    }, 700);
  };
  const [activeSection, setActiveSection] = useState<string>('work');
  const [navOpen, setNavOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [creditCopied, setCreditCopied] = useState(false);

  // Sync active theme attribute on <html>
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('dinesh_portfolio_theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Active section scroll-spy for flanking dots in header (• WORK •)
  useEffect(() => {
    const ids = ['work', 'skills', 'about', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-18% 0px -35% 0px', threshold: [0.1, 0.35, 0.6] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter]);

  const safeIndex = slideIndex >= filteredProjects.length ? 0 : slideIndex;
  const activeProject = filteredProjects[safeIndex] ?? PROJECTS[0];

  const handleFilterChange = (cat: ProjectCategory) => {
    setActiveFilter(cat);
    setSlideIndex(0);
  };

  const goPrev = () => {
    setSlideIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };
  const goNext = () => {
    setSlideIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const handleCopyCredit = async () => {
    const snippet = `<a href="${typeof window !== 'undefined' ? window.location.origin : 'https://your-portfolio-url'}" target="_blank" rel="noopener noreferrer">Built by Dinesh</a>`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCreditCopied(true);
      window.setTimeout(() => setCreditCopied(false), 2200);
    } catch {
      setCreditCopied(false);
    }
  };

  const emailIsPlaceholder = PROFILE.email === '[EMAIL]' || !PROFILE.email.includes('@');
  const linkedinIsPlaceholder =
    PROFILE.linkedinUrl === '[LINKEDIN URL]' || !PROFILE.linkedinUrl.startsWith('http');

  const navItems = [
    { id: 'work', label: 'WORK', href: '#work' },
    { id: 'skills', label: 'SKILLS', href: '#skills' },
    { id: 'about', label: 'ABOUT', href: '#about' },
    { id: 'contact', label: 'CONTACT', href: '#contact' },
  ];

  return (
    <>
      {/* Persistent 10px solid black viewport border frame */}
      <div className="viewport-frame" aria-hidden="true" />

      <div id="top" className="site-shell relative">
        {/* A. HEADER (~74px, solid cobalt/gold with 1px black bottom rule & vertical CTA divider) */}
        <header className="sticky top-[10px] z-50 border-b border-black bg-[var(--brand-bg)]">
          <div className="flex h-[74px] w-full items-stretch justify-between">
            {/* Left Monogram */}
            <a
              href="#top"
              className="flex shrink-0 items-center px-5 transition hover:opacity-80 sm:px-7"
              aria-label="Dineshlingam home"
            >
              <LogoMark className="h-9 w-auto" />
            </a>

            {/* Center-Right Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden flex-1 items-center justify-end gap-4 pr-5 md:flex lg:gap-8 lg:pr-8"
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className="font-condensed inline-flex items-center gap-1.5 text-[1.45rem] font-bold uppercase tracking-wide text-black"
                  >
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-black" aria-hidden="true" />}
                    <RollText text={item.label} />
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-black" aria-hidden="true" />}
                  </a>
                );
              })}

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="font-condensed inline-flex items-center gap-1.5 text-[1.45rem] font-bold uppercase tracking-wide text-black"
              >
                <RollText text="RESUME" hoverText="GET PDF" />
              </a>
            </nav>

            {/* Far-Right Divided CTA Cell */}
            <a
              href="#contact"
              className="font-condensed hidden shrink-0 items-center justify-center border-l border-black px-5 text-[1.45rem] font-extrabold uppercase tracking-wide text-black transition hover:bg-black hover:text-[var(--brand-bg)] md:flex lg:px-10 lg:text-[1.55rem]"
            >
              <RollText text="LET'S TALK" hoverText="HIRE ME!" />
            </a>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setNavOpen((v) => !v)}
              aria-expanded={navOpen}
              aria-label="Toggle navigation menu"
              className="flex w-[74px] shrink-0 cursor-pointer items-center justify-center border-l border-black text-black md:hidden"
            >
              {navOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>

          {navOpen && (
            <div className="border-t border-black bg-[var(--brand-bg)] px-5 py-4 md:hidden">
              <div className="flex flex-col gap-3">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setNavOpen(false)}
                    className="font-condensed text-2xl font-bold uppercase tracking-wide text-black"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFileName}
                  onClick={() => setNavOpen(false)}
                  className="inline-flex w-fit items-center gap-2 rounded-lg border-2 border-black bg-white px-4 py-2 font-condensed text-xl font-bold uppercase text-black"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              </div>
            </div>
          )}
        </header>

        <main>
          {/* B. HERO SECTION — Cobalt sky / golden spotlight + dashed split card + uploadable character */}
          <section
            aria-label="Introduction"
            className="relative overflow-hidden border-b border-black pt-10 lg:min-h-[680px] lg:pt-0"
          >
            {/* Subtle layered sky clouds or Gold Mode spotlight beams */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              {goldMode ? (
                <>
                  <div className="gold-beam absolute -top-24 -left-20 h-[140%] w-[36%] bg-white/16 blur-sm" />
                  <div className="gold-beam absolute -top-20 left-[30%] h-[140%] w-[24%] bg-[#ffe885]/22 blur-sm" />
                  <div className="absolute right-0 bottom-0 left-0 h-32 bg-gradient-to-t from-black/15 to-transparent" />
                </>
              ) : (
                <>
                  <div className="absolute top-12 -left-12 h-28 w-72 rounded-full bg-white/14" />
                  <div className="absolute top-28 right-12 h-24 w-64 rounded-full bg-white/12" />
                  <div className="absolute bottom-24 left-[28%] h-20 w-56 rounded-full bg-white/10" />
                </>
              )}
            </div>

            <div className="relative z-10 mx-auto grid max-w-[1380px] items-end gap-10 px-5 sm:px-8 lg:min-h-[680px] lg:grid-cols-[1.06fr_0.94fr] lg:gap-6 lg:px-12">
              {/* Left Hero Box split by 1px dashed black rule */}
              <div className="flex flex-col justify-center pb-4 lg:py-16">
                <div className="overflow-hidden rounded-[22px] border border-black bg-white/12 backdrop-blur-[4px]">
                  {/* Upper cell: Giant Gasoek One HEY! */}
                  <div className="border-b border-dashed border-black px-6 py-7 sm:px-9 sm:py-9">
                    <span className="mb-2 inline-block rounded-full border border-black bg-white px-3 py-0.5 font-mono text-[11px] font-semibold text-black">
                      {PROFILE.availability}
                    </span>
                    <h1 className="font-heavy text-[clamp(4.4rem,10vw,8.2rem)] leading-[0.88] tracking-tight text-black">
                      HEY!
                    </h1>
                  </div>

                  {/* Lower cell: Bio pitch, role, buttons, social icons */}
                  <div className="px-6 py-6 sm:px-9 sm:py-7">
                    <p className="font-condensed text-2xl font-extrabold uppercase tracking-wide text-black sm:text-3xl">
                      {PROFILE.name} — {PROFILE.title}
                    </p>
                    <p className="mt-2.5 max-w-xl text-sm leading-relaxed font-medium text-black/90 sm:text-base">
                      {PROFILE.pitch}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href="#work"
                        className="inline-flex items-center overflow-hidden rounded-lg border border-black bg-white font-condensed text-xl font-bold uppercase tracking-wide text-black shadow-[4px_4px_0_#000] transition hover:-translate-y-0.5"
                      >
                        <span className="flex h-11 w-11 items-center justify-center border-r border-black bg-black text-white">
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="px-5">View Work</span>
                      </a>

                      <a
                        href={PROFILE.resumePath}
                        download={PROFILE.resumeFileName}
                        className="inline-flex h-11 items-center gap-2 rounded-lg border border-black bg-black px-5 font-condensed text-xl font-bold uppercase tracking-wide text-white shadow-[4px_4px_0_rgba(0,0,0,0.3)] transition hover:-translate-y-0.5"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        Download Resume
                      </a>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5">
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded border border-black bg-white/85 px-3 py-1 font-mono text-xs font-semibold text-black hover:bg-white"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        GitHub
                      </a>
                      {linkedinIsPlaceholder ? (
                        <a
                          href="#contact"
                          className="placeholder-pill inline-flex items-center gap-1.5"
                        >
                          <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                          {PROFILE.linkedinUrl}
                        </a>
                      ) : (
                        <a
                          href={PROFILE.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded border border-black bg-white/85 px-3 py-1 font-mono text-xs font-semibold text-black hover:bg-white"
                        >
                          <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                          LinkedIn
                        </a>
                      )}
                      {emailIsPlaceholder ? (
                        <a
                          href="#contact"
                          className="placeholder-pill inline-flex items-center gap-1.5"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          {PROFILE.email}
                        </a>
                      ) : (
                        <a
                          href={`mailto:${PROFILE.email}`}
                          aria-label={`Send email to ${PROFILE.email}`}
                          title={PROFILE.email}
                          className="inline-flex items-center gap-1.5 rounded border border-black bg-white/85 px-3 py-1 font-mono text-xs font-semibold text-black hover:bg-white"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          Mail
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Illustrated / Custom 3D Character Portrait */}
              <HeroCharacterSlot theme={theme} />
            </div>
          </section>

          {/* C. WORK SECTION — Horizon hills + giant peeking WORK + split 2-column carousel */}
          <section
            id="work"
            aria-labelledby="work-heading"
            className="relative overflow-hidden border-b border-black py-20 lg:py-24"
          >
            {/* Graphic rolling landscape hills behind lower half */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
              className="pointer-events-none absolute right-0 bottom-0 left-0 h-[260px] w-full"
            >
              <path
                d="M0 150 Q320 60 660 155 T1440 120 L1440 320 L0 320 Z"
                fill={activeTheme.hillA}
                stroke="#000"
                strokeWidth="3"
              />
              <path
                d="M0 210 Q420 135 840 215 T1440 185 L1440 320 L0 320 Z"
                fill={activeTheme.hillB}
                stroke="#000"
                strokeWidth="3"
              />
              <path
                d="M0 265 Q520 225 1020 272 T1440 245 L1440 320 L0 320 Z"
                fill={activeTheme.hillC}
                stroke="#000"
                strokeWidth="3"
              />
            </svg>

            {/* Giant peeking white condensed WORK title */}
            <h2
              id="work-heading"
              aria-label="Work"
              className="font-condensed pointer-events-none absolute top-4 right-8 text-[clamp(5.2rem,14vw,12rem)] leading-none font-extrabold uppercase tracking-tight text-white/95 select-none lg:right-16"
            >
              WORK
            </h2>

            <div className="relative z-10 mx-auto max-w-[1220px] px-5 pt-10 sm:px-8">
              {/* Filter pills & quick jump row */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
                  {PROJECT_FILTERS.map((f) => {
                    const active = activeFilter === f;
                    return (
                      <button
                        key={f}
                        type="button"
                        onClick={() => handleFilterChange(f)}
                        aria-pressed={active}
                        className={`cursor-pointer rounded-full border-2 border-black px-4 py-1 font-condensed text-lg font-bold uppercase tracking-wide transition ${
                          active
                            ? 'bg-black text-white shadow-[3px_3px_0_rgba(255,255,255,0.6)]'
                            : 'bg-white text-black hover:-translate-y-0.5'
                        }`}
                      >
                        {f}
                      </button>
                    );
                  })}
                </div>

                {/* Quick project code jumpers (1-5) so recruiters scan all 5 immediately */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {filteredProjects.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      className={`cursor-pointer rounded border-2 border-black px-2.5 py-0.5 font-mono text-[11px] font-bold transition ${
                        idx === safeIndex
                          ? 'bg-black text-white'
                          : 'bg-white/85 text-black hover:bg-white'
                      }`}
                    >
                      0{p.order} {p.code}
                    </button>
                  ))}
                </div>
              </div>

              {/* Signature Split 2-Column Carousel Card */}
              <div className="relative">
                {/* Floating semicircular black edge arrows */}
                {filteredProjects.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous project"
                      className="hidden cursor-pointer items-center justify-center rounded-r-full border-2 border-l-0 border-black bg-black text-white transition hover:bg-white hover:text-black lg:absolute lg:top-1/2 lg:-left-12 lg:z-30 lg:flex lg:h-20 lg:w-12 lg:-translate-y-1/2"
                    >
                      <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next project"
                      className="hidden cursor-pointer items-center justify-center rounded-l-full border-2 border-r-0 border-black bg-black text-white transition hover:bg-white hover:text-black lg:absolute lg:top-1/2 lg:-right-12 lg:z-30 lg:flex lg:h-20 lg:w-12 lg:-translate-y-1/2"
                    >
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}

                <article
                  key={activeProject.id}
                  className="animate-slide-reveal grid overflow-hidden rounded-[26px] border-[3px] border-black bg-black shadow-[10px_10px_0_#000] lg:grid-cols-[0.94fr_1.06fr]"
                >
                  {/* Left Info Panel: black top code banner + frosted colored bottom */}
                  <div
                    className="flex flex-col justify-between backdrop-blur-md"
                    style={{ backgroundColor: activeProject.tintRgba }}
                  >
                    {/* Solid black top header with giant white Gasoek One 3-letter code */}
                    <div className="flex items-center justify-between bg-black px-6 py-5 sm:px-8">
                      <span className="font-heavy text-[clamp(3.6rem,6vw,5.4rem)] leading-none tracking-tight text-white">
                        {activeProject.code}
                      </span>
                      <span
                        className="rounded border px-2.5 py-1 font-mono text-xs font-bold uppercase"
                        style={{
                          borderColor: activeProject.badgeHex,
                          color: activeProject.badgeHex,
                        }}
                      >
                        0{activeProject.order} / 05
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                      <div>
                        <p className="font-condensed text-xs font-bold uppercase tracking-[0.16em] text-black/75">
                          Project
                        </p>
                        <h3 className="font-condensed text-[clamp(2.4rem,4vw,3.3rem)] leading-[0.94] font-extrabold uppercase tracking-tight text-black">
                          {activeProject.title}
                        </h3>

                        {/* Hairline rule with downward black triangles above tech tags */}
                        <div className="my-4">
                          <div className="flex flex-wrap gap-6 px-2">
                            <span className="pin-tri-down" aria-hidden="true" />
                            <span className="pin-tri-down" aria-hidden="true" />
                            <span className="pin-tri-down" aria-hidden="true" />
                            <span className="pin-tri-down hidden sm:block" aria-hidden="true" />
                          </div>
                          <div className="h-[1.5px] w-full bg-black" />
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {activeProject.tech.map((t) => (
                              <span
                                key={t}
                                className="rounded border border-black bg-white/80 px-2 py-0.5 font-mono text-[11px] font-semibold text-black"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        <p className="text-sm leading-relaxed font-medium text-black">
                          {activeProject.summary}
                        </p>

                        <div className="mt-4 space-y-1.5 text-xs text-black/90">
                          <p>
                            <strong className="font-condensed text-sm uppercase tracking-wider">Problem: </strong>
                            {activeProject.problem}
                          </p>
                          <p className="flex flex-wrap items-center gap-1.5">
                            <strong className="font-condensed text-sm uppercase tracking-wider">My Role:</strong>
                            {activeProject.roleIsPlaceholder ? (
                              <span className="placeholder-pill">{activeProject.role}</span>
                            ) : (
                              <span>{activeProject.role}</span>
                            )}
                          </p>
                        </div>
                      </div>

                      {/* Bottom action row + counter */}
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black pt-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(activeProject)}
                            className="inline-flex cursor-pointer items-center overflow-hidden rounded border-2 border-black bg-white font-condensed text-lg font-extrabold uppercase tracking-wide text-black transition hover:bg-black hover:text-white"
                          >
                            <span className="flex h-9 w-9 items-center justify-center border-r-2 border-black">
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span className="px-3.5">View Work</span>
                          </button>

                          <a
                            href={activeProject.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-10 items-center gap-1.5 rounded border-2 border-black bg-black px-3 font-mono text-xs font-semibold text-white hover:opacity-85"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            Repo
                          </a>

                          {activeProject.liveUrl && !activeProject.liveIsPlaceholder && (
                            <a
                              href={activeProject.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-10 items-center gap-1 rounded border-2 border-black bg-white px-3 font-mono text-xs font-semibold text-black hover:bg-neutral-100"
                            >
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              Live
                            </a>
                          )}

                          {activeProject.liveIsPlaceholder && (
                            <span className="placeholder-pill">Live: {activeProject.liveUrl}</span>
                          )}
                        </div>

                        <span className="font-heavy text-xl text-black">
                          {safeIndex + 1}/{filteredProjects.length}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Media Panel (click opens full case study) */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(activeProject)}
                    aria-label={`Open case study for ${activeProject.title}`}
                    className="group relative block h-full min-h-[290px] w-full cursor-pointer border-t-[3px] border-black bg-[#09090b] text-left lg:border-t-0 lg:border-l-[3px]"
                  >
                    <ProjectVisual
                      project={activeProject}
                      className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                </article>

                {/* Mobile prev/next arrows */}
                {filteredProjects.length > 1 && (
                  <div className="mt-4 flex justify-center gap-4 lg:hidden">
                    <button
                      type="button"
                      onClick={goPrev}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border-2 border-black bg-black px-5 py-2 font-condensed text-lg font-bold uppercase text-white"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Prev
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border-2 border-black bg-black px-5 py-2 font-condensed text-lg font-bold uppercase text-white"
                    >
                      Next <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* D. SKILLS SECTION — Hanging metallic lanyard rail with swinging cards */}
          <section
            id="skills"
            aria-labelledby="skills-heading"
            className="relative border-b border-black bg-[var(--brand-bg)] py-20"
          >
            <div className="mx-auto mb-4 grid max-w-[1280px] items-end gap-4 px-5 sm:px-8 md:grid-cols-[1fr_1fr]">
              <h2
                id="skills-heading"
                className="font-condensed text-[clamp(4.2rem,9vw,7.4rem)] leading-[0.86] font-extrabold uppercase tracking-tight text-black"
              >
                SKILLS
              </h2>
              <p className="max-w-md justify-self-start text-sm leading-relaxed font-medium text-black/90 sm:text-base md:justify-self-end md:text-right">
                Five core engineering groups hung along the rail—drag horizontally to inspect every language, framework, database, blockchain tool, and workflow.
              </p>
            </div>

            <SkillsLanyardRail />
          </section>

          {/* E. ABOUT SECTION — Floodlit Night-Match Cricket Stadium + crisp white Jumbotron card */}
          <CricketStadiumStage theme={theme}>
            <div className="mx-auto max-w-4xl overflow-hidden rounded-[22px] border-2 border-black bg-[var(--brand-paper)] shadow-[10px_10px_0_#000]">
              <div className="grid gap-5 p-5 sm:p-7 md:grid-cols-[0.68fr_1.32fr] md:items-center">
                <div>
                  <h2
                    id="about-heading"
                    className="font-condensed text-[clamp(4.4rem,8vw,6.8rem)] leading-[0.86] font-extrabold uppercase tracking-tight text-black"
                  >
                    ABOUT
                  </h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="font-condensed text-xs font-bold uppercase tracking-[0.18em] text-black/60">
                      Bio
                    </p>
                    <p className="mt-1 text-sm leading-relaxed font-medium text-black sm:text-base">
                      {PROFILE.aboutBio}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 border-t border-black pt-4 sm:grid-cols-2">
                    <div>
                      <p className="font-condensed text-xs font-bold uppercase tracking-[0.16em] text-black/60">
                        Degree
                      </p>
                      <p className="text-sm font-semibold text-black">{PROFILE.degree}</p>
                    </div>
                    <div>
                      <p className="font-condensed text-xs font-bold uppercase tracking-[0.16em] text-black/60">
                        University
                      </p>
                      <p className="text-sm font-semibold text-black">{PROFILE.university}</p>
                    </div>
                    <div className="sm:col-span-2">
                      <p className="font-condensed text-xs font-bold uppercase tracking-[0.16em] text-black/60">
                        Graduation Year
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-black">{PROFILE.graduationYear}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Scoreboard + Scrolling Marquee Strip */}
              <div className="flex flex-col border-t-2 border-black sm:flex-row sm:items-stretch">
                <div className="flex shrink-0 items-center justify-center gap-2 border-b-2 border-black bg-black px-5 py-3 text-white sm:border-r-2 sm:border-b-0">
                  <span className="font-mono text-[10px] text-white/70">ROLES</span>
                  <span className="rounded bg-[var(--brand-bg)] px-2 py-0.5 font-heavy text-sm text-black">
                    4
                  </span>
                  <span>-</span>
                  <span className="font-mono text-[10px] text-white/70">PROJ</span>
                  <span className="rounded bg-white px-2 py-0.5 font-heavy text-sm text-black">
                    5
                  </span>
                </div>

                <div className="flex-1 overflow-hidden bg-neutral-100 py-3">
                  <div className="marquee-track items-center gap-6 px-4 font-condensed text-lg font-extrabold uppercase tracking-wider text-black">
                    {[...ABOUT_MARQUEE_ITEMS, ...ABOUT_MARQUEE_ITEMS].map((item, i) => (
                      <span key={i} className="inline-flex items-center gap-6 whitespace-nowrap">
                        <span>{item}</span>
                        <span aria-hidden="true" className="text-black/40">/</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </CricketStadiumStage>

          {/* Optional Experience & Achievements — strictly hidden while empty ([ADD]) */}
          {EXPERIENCES.length > 0 && (
            <section
              id="experience"
              aria-labelledby="exp-heading"
              className="border-t-2 border-black bg-[var(--brand-bg)] px-5 py-16 sm:px-8"
            >
              <div className="mx-auto max-w-5xl">
                <h2
                  id="exp-heading"
                  className="font-condensed mb-8 text-6xl font-extrabold uppercase text-black"
                >
                  EXPERIENCE
                </h2>
                <div className="grid gap-5 md:grid-cols-2">
                  {EXPERIENCES.map((exp, i) => (
                    <div
                      key={i}
                      className="rounded-2xl border-2 border-black bg-white p-6 shadow-[6px_6px_0_#000]"
                    >
                      <span className="font-mono text-xs font-semibold text-black/60">{exp.period}</span>
                      <h3 className="font-condensed mt-1 text-2xl font-extrabold uppercase text-black">{exp.title}</h3>
                      <p className="text-sm font-semibold text-black/80">{exp.organization}</p>
                      <p className="mt-2 text-sm text-black/80">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* F. CONTACT SECTION — Organic bold wave transition + curved READY TO BUILD? + contact form */}
          <section
            id="contact"
            aria-labelledby="contact-heading"
            className="relative bg-[var(--brand-bg)] pb-24"
          >
            {/* Sweeping curved wave with bold black stroke + curved SVG lettering */}
            <div className="relative -mt-4 w-full overflow-hidden">
              <svg viewBox="0 0 1440 240" className="block h-auto w-full" aria-hidden="true">
                <defs>
                  <path
                    id="contact-wave-text-path"
                    d="M60 155 Q420 55 760 135 T1380 120"
                  />
                </defs>
                <path
                  d="M-20 105 Q380 5 760 95 T1460 80 L1460 250 L-20 250 Z"
                  fill="var(--brand-bg)"
                />
                <path
                  d="M-20 105 Q380 5 760 95 T1460 80"
                  fill="none"
                  stroke="#000000"
                  strokeWidth="12"
                />
                <text
                  fill="#FFFFFF"
                  fontFamily="Alumni Sans, sans-serif"
                  fontSize="112"
                  fontWeight="800"
                  letterSpacing="2"
                >
                  <textPath
                    href="#contact-wave-text-path"
                    startOffset="50%"
                    textAnchor="middle"
                  >
                    READY TO BUILD?
                  </textPath>
                </text>
              </svg>
            </div>

            <div className="mx-auto max-w-[1140px] px-5 pt-4 sm:px-8">
              <h2 id="contact-heading" className="sr-only">
                Contact Dineshlingam
              </h2>

              <div className="grid items-start gap-8 lg:grid-cols-[0.88fr_1.12fr]">
                {/* Left bold editorial info stack + vector node graphic */}
                <div className="space-y-6">
                  {/* Graphic black-and-cobalt/gold node emblem replacing guitar metaphor */}
                  <div className="rounded-[24px] border-2 border-black bg-black p-6 text-white shadow-[8px_8px_0_rgba(0,0,0,0.3)]">
                    <svg viewBox="0 0 380 140" className="h-auto w-full" aria-hidden="true">
                      <line x1="56" y1="70" x2="190" y2="70" stroke="var(--brand-bg)" strokeWidth="6" />
                      <line x1="190" y1="70" x2="324" y2="70" stroke="#FFFFFF" strokeWidth="6" />
                      <circle cx="56" cy="70" r="30" fill="var(--brand-bg)" stroke="#FFF" strokeWidth="4" />
                      <rect x="156" y="36" width="68" height="68" rx="14" fill="#FFFFFF" stroke="var(--brand-bg)" strokeWidth="5" />
                      <circle cx="324" cy="70" r="30" fill="#111" stroke="var(--brand-bg)" strokeWidth="5" />
                      <text x="56" y="76" textAnchor="middle" fill="#000" fontFamily="JetBrains Mono, monospace" fontSize="14" fontWeight="700">DEV</text>
                      <text x="190" y="78" textAnchor="middle" fill="#000" fontFamily="Gasoek One, sans-serif" fontSize="22">DL</text>
                      <text x="324" y="76" textAnchor="middle" fill="#FFF" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="700">WEB3</text>
                    </svg>
                    <p className="mt-4 text-sm leading-relaxed text-white/85">
                      Open for SWE, SDE, AI, and Blockchain internships leading to full-time roles—plus freelance builds.
                    </p>
                  </div>

                  {/* Direct contact links — clean uniform icon + label + short handle cards */}
                  <div className="space-y-3 text-black">
                    <a
                      href={emailIsPlaceholder ? '#contact' : `mailto:${PROFILE.email}`}
                      className="group flex items-center justify-between gap-4 rounded-2xl border-2 border-black bg-white p-3.5 shadow-[4px_4px_0_#000] transition hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#000]"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-black bg-[var(--brand-bg)] text-black">
                          <Mail className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-condensed text-xs font-bold uppercase tracking-[0.16em] text-black/60">
                            Email
                          </p>
                          <p className="truncate font-mono text-sm font-semibold text-black">
                            {PROFILE.email}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-black transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>

                    <a
                      href={linkedinIsPlaceholder ? '#contact' : PROFILE.linkedinUrl}
                      target={linkedinIsPlaceholder ? undefined : '_blank'}
                      rel={linkedinIsPlaceholder ? undefined : 'noopener noreferrer'}
                      className="group flex items-center justify-between gap-4 rounded-2xl border-2 border-black bg-white p-3.5 shadow-[4px_4px_0_#000] transition hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#000]"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-black bg-black text-white">
                          <Linkedin className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-condensed text-xs font-bold uppercase tracking-[0.16em] text-black/60">
                            LinkedIn
                          </p>
                          <p className="truncate font-mono text-sm font-semibold text-black">
                            {linkedinIsPlaceholder ? PROFILE.linkedinUrl : 'in/dineshlingam-m-u'}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-black transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>

                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 rounded-2xl border-2 border-black bg-white p-3.5 shadow-[4px_4px_0_#000] transition hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#000]"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-black bg-neutral-100 text-black">
                          <Github className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-condensed text-xs font-bold uppercase tracking-[0.16em] text-black/60">
                            GitHub
                          </p>
                          <p className="truncate font-mono text-sm font-semibold text-black">
                            github.com/DINESHLINGAM-6
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-black transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                  </div>

                  {/* Freelance Footer Snippet Helper */}
                  <div className="rounded-xl border-2 border-dashed border-black bg-white/75 p-4 text-black">
                    <p className="font-condensed text-base font-extrabold uppercase tracking-wide">
                      Attach to Your Freelance Client Sites
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-black/80">
                      Paste this footer link so visitors clicking <strong>{PROFILE.shortName}</strong> open your portfolio:
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyCredit}
                      className="mt-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded border-2 border-black bg-black px-3 py-1.5 font-mono text-[11px] font-semibold text-white"
                    >
                      {creditCopied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {creditCopied ? 'Copied!' : 'Copy "Built by Dinesh" HTML'}
                    </button>
                  </div>
                </div>

                {/* Working Contact Form */}
                <ContactForm />
              </div>
            </div>
          </section>
        </main>

        {/* G. MINIMAL SOLID BLACK FOOTER */}
        <footer className="flex min-h-[280px] flex-col items-center justify-center gap-4 bg-black px-6 py-14 text-center text-white">
          <LogoMark className="h-14 w-auto" color="#FFFFFF" accent="var(--brand-bg)" />
          <p className="font-condensed text-xl font-bold uppercase tracking-[0.14em] text-white/90">
            &copy; 2026 {PROFILE.name.toUpperCase()}
          </p>
          <a
            href="#top"
            className="rounded-full border border-white/30 px-4 py-1 font-mono text-xs text-white/80 transition hover:border-white hover:text-white"
          >
            Built by {PROFILE.shortName}
          </a>
        </footer>
      </div>

      {/* Insane Click-Origin Multi-Color Theme Shockwave Overlay */}
      {themeBurst && (
        <div
          key={themeBurst.key}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[58] overflow-hidden"
        >
          {/* Full-screen radial color ripple wave */}
          <div
            className="theme-wave-overlay absolute inset-0"
            style={{
              ['--wx' as string]: `${themeBurst.x}px`,
              ['--wy' as string]: `${themeBurst.y}px`,
              background: `radial-gradient(circle at ${themeBurst.x}px ${themeBurst.y}px, ${themeBurst.ring} 0%, ${themeBurst.color} 45%, transparent 72%)`,
            }}
          />
          {/* Expanding electric shockwave ring */}
          <div
            className="theme-ring-pulse fixed h-20 w-20 rounded-full border-4"
            style={{
              left: `${themeBurst.x}px`,
              top: `${themeBurst.y}px`,
              borderColor: themeBurst.ring,
              boxShadow: `0 0 28px ${themeBurst.color}`,
            }}
          />
          {/* Multi-color spark burst radiating from clicked swatch */}
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className="theme-spark fixed h-3 w-3 rounded-full border border-black"
              style={{
                left: `${themeBurst.x}px`,
                top: `${themeBurst.y}px`,
                ['--sa' as string]: `${i * 30}deg`,
                backgroundColor: i % 2 === 0 ? themeBurst.ring : themeBurst.color,
              }}
            />
          ))}
        </div>
      )}

      {/* Fixed Bottom Notch 4-Theme Multi-Color Selector Pill */}
      <div className="fixed bottom-[10px] left-1/2 z-60 -translate-x-1/2">
        <div
          role="group"
          aria-label="Choose color theme"
          className="inline-flex items-center gap-1.5 rounded-t-xl border-x border-t border-black bg-black px-3 py-1.5 shadow-[0_-4px_14px_rgba(0,0,0,0.32)]"
        >
          <span className="mr-1 hidden font-condensed text-xs font-extrabold uppercase tracking-[0.14em] text-white/80 sm:inline">
            THEME
          </span>
          {THEMES.map((t) => {
            const active = t.id === theme;
            return (
              <button
                key={t.id}
                type="button"
                onClick={(e) => handleSelectTheme(t, e)}
                aria-pressed={active}
                aria-label={`Switch to ${t.label} theme`}
                title={`${t.label} Theme`}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2 py-0.5 transition"
                style={{
                  backgroundColor: active ? 'rgba(255,255,255,0.16)' : 'transparent',
                  border: active ? `1.5px solid ${t.swatch}` : '1.5px solid transparent',
                }}
              >
                <span
                  aria-hidden="true"
                  className="h-3.5 w-3.5 rounded-full border border-black"
                  style={{
                    backgroundColor: t.swatch,
                    boxShadow: active ? `0 0 8px ${t.swatch}` : 'none',
                  }}
                />
                {active && (
                  <span className="font-condensed text-[11px] font-bold uppercase tracking-wider text-white">
                    {t.label}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
