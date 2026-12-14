import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";

// Muted, looping Vimeo background video for the home page hero.
// The poster sits on top and fades out once playback starts. Fills its (positioned) parent.
const HeroVideo = () => {
  const [mounted, setMounted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Wait for the page to finish loading so the player doesn't compete with first paint.
    const start = () => setMounted(true);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== "https://player.vimeo.com") return;
      try {
        const data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        if (data.event === "ready") {
          iframeRef.current?.contentWindow?.postMessage(
            JSON.stringify({ method: "addEventListener", value: "play" }),
            "https://player.vimeo.com",
          );
        }
        if (data.event === "play") setPlaying(true);
      } catch {
        // Ignore messages that aren't player events.
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className="hero-out absolute inset-0 bg-ink [container-type:size]">
      {mounted && (
        <iframe
          ref={iframeRef}
          src={`https://player.vimeo.com/video/${site.heroVimeoId}?autoplay=1&loop=1&muted=1&background=1&controls=0`}
          title="Earth Dog Films background video"
          allow="autoplay; fullscreen"
          tabIndex={-1}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-0"
          style={{ width: "max(100cqw, 177.78cqh)", height: "max(100cqh, 56.25cqw)" }}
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
