import { useEffect, useRef } from "react";

// Muted cloud timelapse behind the "Ready to tell your story?" call to action.
// It loads and plays only while the section is on screen, and stays a still image for
// visitors who prefer reduced motion. Dark washes keep the text readable and blend the
// video into the dark footer below; the top fades out (a mask) so the light page shows through. Fills its (positioned) parent.
const CloudsBackground = () => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.preload = "auto";
          video.play().catch(() => {
            // Autoplay refused (e.g. low-power mode): the poster stays up.
          });
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,rgba(0,0,0,0.06)_8vh,rgba(0,0,0,0.25)_16vh,rgba(0,0,0,0.6)_25vh,black_36vh)]"
    >
      <video
        ref={ref}
        src="/video/edf-hero-clouds-1080.mp4?v=2"
        poster="/img/earth-dog-films-colorado-mountain-storm-clouds-1600.jpg"
        muted
        loop
        playsInline
        preload="none"
        tabIndex={-1}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ink/60" />
      <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-ink to-transparent" />
    </div>
  );
};

export default CloudsBackground;
