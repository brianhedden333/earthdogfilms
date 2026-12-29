// The home page ("/"). One continuous scroll: content reveals as it arrives, and the dark
// contact area fades in with a gradient. (Replaced the snapping full-screen sections in Index.tsx.)
import { CSSProperties, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "@/styles/home-flow.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Picture from "@/components/Picture";
import ProjectCard from "@/components/ProjectCard";
import ServiceRow from "@/components/ServiceRow";
import LogoGrid from "@/components/LogoGrid";
import Testimonial from "@/components/Testimonial";
import Reveal from "@/components/Reveal";
import VideoLightbox from "@/components/VideoLightbox";
import ProjectPlayer from "@/components/ProjectPlayer";
import HeroVideo from "@/components/HeroVideo";
import CloudsBackground from "@/components/CloudsBackground";
import { site, latestProjects, processSteps, testimonials, Project } from "@/data/site";
import { homeFaqStructuredData } from "@/data/homeFaq";

const eyebrow = "text-[13px] uppercase tracking-[0.12em]";
const textLink =
  "border-b border-current pb-0.5 text-[15px] transition-colors hover:text-brand-text";

const PlayIcon = ({ size, fill }: { size: number; fill: string }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill={fill} aria-hidden="true">
    <path d="M3 1l10 6-10 6z" />
  </svg>
);

// Splits text into words that brighten one after another as the block scrolls (see .hf-words).
// Screen readers get the plain text. Words inside `emphasis` (if it appears in the text) are set in red italics.
const Words = ({ text, emphasis }: { text: string; emphasis?: string }) => {
  const at = emphasis ? text.indexOf(emphasis) : -1;
  const parts: { word: string; em: boolean }[] = [];
  const add = (chunk: string, em: boolean) =>
    chunk.split(" ").filter(Boolean).forEach((word) => parts.push({ word, em }));
  if (emphasis && at >= 0) {
    add(text.slice(0, at), false);
    add(emphasis, true);
    add(text.slice(at + emphasis.length), false);
  } else {
    add(text, false);
  }
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {parts.map(({ word, em }, i) => (
          <span key={i} className="w" style={{ "--i": i, "--n": parts.length } as CSSProperties}>
            {em ? <em className="text-brand">{word}</em> : word}{" "}
          </span>
        ))}
      </span>
    </>
  );
};

// A soft fade between the light page and a dark area, so there's no hard section edge.
const Fade = ({ to }: { to: "dark" | "light" }) => (
  <div
    aria-hidden="true"
    className={`h-[28vh] ${to === "dark" ? "hf-fade-dark" : "hf-fade-light"}`}
  />
);

const IndexFlow = () => {
  const [reelOpen, setReelOpen] = useState(false);
  const [playing, setPlaying] = useState<Project | null>(null);
  const heroRef = useRef<HTMLElement>(null);

  // Arriving with a section hash (e.g. /#s-services): jump straight to that section.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
  }, []);

  // Once the page has scrolled, the header turns half see-through (styled by .is-scrolled in home-flow.css).
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("header");
    if (!header) return;
    const sync = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => {
      window.removeEventListener("scroll", sync);
      header.classList.remove("is-scrolled");
    };
  }, []);

  // One scroll loop drives everything: --hp for the hero, --p on each [data-scroll] element
  // (0 as it enters the bottom of the screen, 1 as it leaves the top), and the header progress bar.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tracked = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll]"));
    const bar = document.querySelector<HTMLElement>("header .progress");
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const hero = heroRef.current;
      const media = hero?.querySelector<HTMLElement>(".hf-hero-media");
      if (hero && media) {
        // 0 at the top of the page, 1 once the video's middle reaches the middle of the screen (full width).
        const r = media.getBoundingClientRect();
        const toCenter = r.top + r.height / 2 - vh / 2; // still to scroll before it's centred
        const total = toCenter + window.scrollY; // distance from the top of the page
        const hp = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 1;
        hero.style.setProperty("--hp", hp.toFixed(4));
      }
      for (const el of tracked) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue; // far off screen
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        el.style.setProperty("--p", p.toFixed(4));
      }
      if (bar) {
        const max = document.documentElement.scrollHeight - vh;
        bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const { featured } = testimonials;

  return (
    <div className="hf-page w-full overflow-x-clip font-sans leading-[normal] text-ink">
      <SEO
        title="Earth Dog Films - Cinematic Storytelling for Brands and Movements"
        description="Earth Dog Films creates powerful, emotionally resonant video content for mission-driven brands, educators, and changemakers in Boulder, Colorado. Award-winning documentary and brand film production."
        canonical="/"
        structuredData={homeFaqStructuredData}
      />
      <Header variant="home" />

      <main>
        {/* Hero: headline, then the video opens out to full width as you scroll. */}
        <section id="s-top" ref={heroRef} className="pt-[124px] max-[760px]:pt-[140px]">
          <div className="hf-hero-copy flex flex-wrap items-end justify-between gap-x-10 gap-y-6 px-[6vw] pb-8">
            <h1 className="m-0 font-display text-[clamp(48px,6.6vw,104px)] font-normal leading-[0.98] tracking-[-0.02em]">
              <span className="hf-line">
                <span className="hf-up">Cinematic storytelling for brands</span>
              </span>
              <span className="hf-line">
                <span className="hf-up" style={{ "--d": "0.25s" } as CSSProperties}>
                  <em className="text-brand">and movements.</em>
                </span>
              </span>
            </h1>
            <span className={`hf-fade text-ink-4 ${eyebrow}`}>Award-winning · Boulder, Colorado</span>
          </div>
          <div className="hf-hero-media group relative h-[78vh] min-h-[420px] overflow-hidden max-[760px]:h-[62vh]">
            <div className="hf-hero-inner absolute inset-0">
              <HeroVideo />
            </div>
            {/* Centred; fades in when the video is hovered (or the button has keyboard focus).
                Always shown on touch screens, which can't hover. */}
            <button
              type="button"
              onClick={() => setReelOpen(true)}
              className="absolute left-1/2 top-1/2 inline-flex min-h-[44px] -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-full bg-paper py-3 pl-3.5 pr-6 text-[15px] font-medium text-ink opacity-0 transition-[opacity,color] duration-150 hover:text-brand-text focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand">
                <PlayIcon size={12} fill="#FFFFFF" />
              </span>
              Watch our reel
            </button>
          </div>
        </section>

        {/* Who we are: the statement lights up word by word. */}
        <section id="s-about" className="px-[6vw] pb-24 pt-32 max-[760px]:pb-16 max-[760px]:pt-20">
          <Reveal className={`mb-8 text-brand-text ${eyebrow}`}>Who we are</Reveal>
          <p
            data-scroll
            className="hf-words m-0 max-w-[1180px] font-display text-[clamp(34px,3.5vw,56px)] leading-[1.18]"
          >
            <Words text="Earth Dog Films is an award-winning production company helping mission-driven brands, educators and changemakers connect with their audiences through powerful, emotionally resonant video." />
          </p>
          <div className="mt-10 grid gap-8 min-[761px]:grid-cols-[minmax(0,1fr)_auto] min-[761px]:items-end">
            <Reveal delay={100}>
              <p className="m-0 max-w-[620px] text-xl leading-[1.55] text-ink-3">
                From campaign films to founder stories, we bring your message to life with{" "}
                <em className="text-brand-text">depth, clarity and heart.</em>
              </p>
            </Reveal>
            <Reveal delay={200}>
              <Link to="/about" className={textLink}>
                More about the studio
              </Link>
            </Reveal>
          </div>
        </section>

        {/* Latest projects: cards rise and unmask one after another. */}
        <section id="s-work" className="px-[6vw] pb-16">
          <Reveal className="mb-9 flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="m-0 font-display text-[clamp(44px,12vw,60px)] font-normal leading-[1.2]">Latest projects</h2>
            <Link to="/portfolio" className={textLink}>
              View the full portfolio
            </Link>
          </Reveal>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-9">
            {latestProjects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 120}>
                <ProjectCard project={p} variant="home" imageWrapClassName="reveal-img" onPlay={setPlaying} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* A line of what we make, sliding sideways with the scroll. */}
        <div data-scroll aria-hidden="true" className="overflow-hidden py-10">
          <div className="hf-band whitespace-nowrap font-display text-[clamp(56px,9vw,150px)] leading-none text-ink/[0.09]">
            Documentary · Brand films · Social content · Music & dance · Documentary · Brand films
          </div>
        </div>

        {/* Reel: on the same light page; the frame grows into place as it comes up. */}
        <section id="s-reel" className="px-[6vw] py-24 max-[760px]:py-16">
          <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] items-center gap-14">
            <div>
              <Reveal className={`mb-5 text-brand-text ${eyebrow}`}>Brand reel · {site.reel.duration}</Reveal>
              <Reveal delay={100}>
                <h2 className="m-0 font-display text-[clamp(48px,5vw,80px)] font-normal leading-none">
                  Our story in motion.
                </h2>
              </Reveal>
              <Reveal delay={200}>
                <p className="m-0 mt-6 max-w-[400px] text-lg leading-[1.6] text-ink-3">
                  Documentary, campaign and brand work in just over a minute.
                </p>
              </Reveal>
            </div>
            <div data-scroll className="min-[761px]:col-span-2">
              <button
                type="button"
                onClick={() => setReelOpen(true)}
                aria-label="Play the Earth Dog Films brand reel"
                className="hf-grow group relative block w-full overflow-hidden rounded-md"
              >
                <Picture
                  image={site.reel.image}
                  alt="Earth Dog Films reel title frame"
                  sizes="(max-width: 760px) 88vw, 60vw"
                  className="aspect-video w-full object-cover"
                />
                <span className="absolute left-1/2 top-1/2 flex h-[88px] w-[88px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper transition-transform duration-300 group-hover:scale-110">
                  <PlayIcon size={24} fill="#1A1917" />
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Process: the heading stays put while the steps arrive beside it. */}
        <section id="s-services" className="px-[6vw] py-16">
          <div className="grid w-full gap-16 max-[760px]:gap-10 min-[761px]:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div className="min-[761px]:sticky min-[761px]:top-32 min-[761px]:self-start">
              <Reveal className={`mb-5 text-brand-text ${eyebrow}`}>Our process</Reveal>
              <Reveal delay={100}>
                <h2 className="m-0 font-display text-[clamp(44px,12vw,60px)] font-normal leading-[1.02]">
                  From concept to completion.
                </h2>
              </Reveal>
            </div>
            <div className="flex flex-col">
              {processSteps.map((s, i) => (
                <Reveal key={s.num} delay={i * 80}>
                  <ServiceRow {...s} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Clients */}
        <section id="s-clients" className="px-[6vw] py-24 max-[760px]:py-16">
          <Reveal>
            <h2 className="m-0 mb-12 text-center font-display text-[clamp(36px,3.4vw,52px)] font-normal leading-[1.2]">
              Trusted by organizations that make a difference
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <LogoGrid cellClassName="h-[100px] min-[761px]:h-[130px]" />
          </Reveal>
        </section>

        {/* Testimonials: the featured quote lights up like the statement above. */}
        <section id="s-quotes" className="px-[6vw] pb-16 pt-8">
          <figure className="m-0 mx-auto max-w-[1080px] text-center">
            <blockquote data-scroll className="hf-words m-0 font-display text-[clamp(30px,3.2vw,48px)] leading-[1.2]">
              <Words text={`“${featured.text}”`} emphasis={featured.emphasis} />
            </blockquote>
            <Reveal>
              <figcaption className="mt-[22px] text-[15px] text-ink-3">{featured.who}</figcaption>
            </Reveal>
          </figure>
          <div className="mx-auto mt-16 grid max-w-[1080px] grid-cols-1 gap-8 md:grid-cols-2 max-[760px]:mt-10">
            {testimonials.cards.map((q, i) => (
              <Reveal key={q.who} delay={i * 120}>
                <Testimonial {...q} className="h-full" />
              </Reveal>
            ))}
          </div>
        </section>

        {/* Contact: the page settles into the dark footer. */}
        <Fade to="dark" />
        <section id="s-contact" className="relative bg-ink px-[6vw] text-paper">
          <CloudsBackground />
          <div className="relative flex flex-col items-center pb-36 pt-24 text-center max-[760px]:pb-24 max-[760px]:pt-16">
            <Reveal>
              <img src={site.logo} alt="" width={84} height={84} className="h-[84px] w-[84px] object-contain" />
            </Reveal>
            <Reveal delay={100}>
              <h2 className="m-0 mt-6 font-display text-[clamp(56px,7vw,112px)] font-normal leading-none">
                Ready to tell your story?
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="m-0 mt-6 text-[19px] text-ink-dim">Let’s create something meaningful together.</p>
            </Reveal>
            <Reveal delay={300} className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center rounded-full bg-brand px-8 py-4 text-base font-medium text-white transition-colors hover:bg-brand-text"
              >
                Let’s tell your story
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#5A5853] px-8 py-4 text-base text-paper transition-colors hover:border-paper"
              >
                Watch our work
              </Link>
            </Reveal>
          </div>
        </section>
        <div className="bg-ink px-[6vw] text-paper">
          <Footer variant="dark" />
        </div>
      </main>

      <VideoLightbox
        isOpen={reelOpen}
        onClose={() => setReelOpen(false)}
        vimeoId={site.reel.vimeoId}
        title="Earth Dog Films brand reel"
        poster={`/img/${site.reel.image}-1600.jpg`}
      />
      <ProjectPlayer project={playing} onClose={() => setPlaying(null)} />
    </div>
  );
};

export default IndexFlow;
