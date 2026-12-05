import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { projects } from "@/data/site";
import Picture from "@/components/Picture";

// How long each piece stays on screen before the next one fades in.
const INTERVAL_MS = 2000;

const slides = projects.filter((p) => p.image && !p.vertical);

// One portfolio still at a time, crossfading to the next every two seconds.
// Pauses on hover/focus, and holds still for people who prefer reduced motion.
const PortfolioCarousel = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLAnchorElement>(null);

  // Only rotate while the gallery is on screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused, visible]);

  const current = slides[index];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <Link
      ref={ref}
      to="/portfolio"
      onClick={() => window.scrollTo(0, 0)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-label="See our portfolio"
      className="group block text-ink"
    >
      <div className="relative aspect-video overflow-hidden rounded-md bg-ink">
        {slides.map((p, i) => (
          <div
            key={p.slug}
            aria-hidden={i !== index}
            className={cn(
              "absolute inset-0 transition-opacity duration-700 ease-out",
              i === index ? "opacity-100" : "opacity-0",
            )}
          >
            <Picture
              image={p.image}
              alt={p.alt}
              sizes="(max-width: 760px) 88vw, 60vw"
              eager={i < 2}
              className={cn(
                "h-full w-full object-cover transition-transform ease-out motion-reduce:transition-none",
                // A slow push-in while the slide is on screen.
                i === index ? "scale-[1.06] duration-[2700ms]" : "scale-100 duration-0",
              )}
            />
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-6" aria-live="polite">
        <div className="min-w-0">
          <div className="truncate font-display text-[28px] leading-[1.15] transition-colors group-hover:text-brand-text">
            {current.title}
          </div>
          <div className="mt-1.5 text-xs uppercase tracking-[0.12em] text-brand-text">{current.category}</div>
        </div>
        <div className="whitespace-nowrap text-[13px] tabular-nums text-ink-4">
          {pad(index + 1)} / {pad(slides.length)}
        </div>
      </div>
    </Link>
  );
};

export default PortfolioCarousel;
