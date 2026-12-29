import { useEffect, useState } from "react";
import { site } from "@/data/site";

// Muted, looping background video for the home page hero, served from the site itself.
// The poster sits on top and fades out once playback starts. Fills its (positioned) parent.
const HeroVideo = () => {
  const [mounted, setMounted] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Wait for the page to finish loading so the video doesn't compete with first paint.
    const start = () => setMounted(true);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  return (
    <div className="hero-out absolute inset-0 bg-ink">
      {mounted && (
        <video
          src={site.heroVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          tabIndex={-1}
          aria-hidden="true"
          onPlaying={() => setPlaying(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      )}
      <picture>
        <source
          type="image/webp"
          srcSet="/img/earth-dog-films-colorado-mountain-storm-clouds-800.webp 800w, /img/earth-dog-films-colorado-mountain-storm-clouds-1600.webp 1600w, /img/earth-dog-films-colorado-mountain-storm-clouds-2400.webp 2400w"
          sizes="100vw"
        />
        <img
          src="/img/earth-dog-films-colorado-mountain-storm-clouds-1600.jpg"
          alt="Colorado mountain valley under storm clouds, filmed by Earth Dog Films"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-1000"
          style={{ opacity: playing ? 0 : 1 }}
        />
      </picture>
    </div>
  );
};

export default HeroVideo;
