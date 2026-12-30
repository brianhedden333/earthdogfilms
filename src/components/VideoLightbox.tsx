
import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { X } from "lucide-react";
import { isMuxId, muxEmbedUrl } from "@/data/site";

const POSTER_FADE_IN_MS = 500;
const POSTER_HOLD_MS = 500;

/**
 * The player iframe with the clicked thumbnail faded in on top while it loads.
 * The thumbnail fades in (0.5s), holds (0.5s), then fades away to reveal the player.
 * The Mux player underneath opens on the same thumbnail, so the hand-off is seamless
 * even if the video hasn't started yet.
 */
const PlayerWithPoster = ({ src, title, poster }: { src: string; title: string; poster?: string }) => {
  const [posterIn, setPosterIn] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    // Start transparent, then fade the thumbnail in on the next frame.
    const id = requestAnimationFrame(() => setPosterIn(true));
    const reveal = window.setTimeout(() => setRevealed(true), POSTER_FADE_IN_MS + POSTER_HOLD_MS);
    return () => {
      cancelAnimationFrame(id);
      window.clearTimeout(reveal);
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <iframe
        src={src}
        className="h-full w-full"
        allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
        allowFullScreen
        title={title}
      />
      {poster && (
        <img
          src={poster}
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity ease-out ${
            revealed ? "opacity-0 duration-700" : posterIn ? "opacity-100 duration-500" : "opacity-0 duration-500"
          }`}
        />
      )}
    </div>
  );
};

interface VideoLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  vimeoId?: string;
  youtubeId?: string;
  title: string;
  vertical?: boolean;
  // Image (site path or URL) shown before playback: the same thumbnail the visitor clicked.
  poster?: string;
}

const VideoLightbox = ({ isOpen, onClose, vimeoId, youtubeId, title, vertical = false, poster }: VideoLightboxProps) => {
  const getEmbedUrl = () => {
    // Opens on the website's thumbnail for this video when given; otherwise on its first frame.
    if (vimeoId && isMuxId(vimeoId)) return muxEmbedUrl(vimeoId, { title, poster });
    if (vimeoId) {
      // Handle private/unlisted videos with hash (format: "videoId/hash")
      if (vimeoId.includes('/')) {
        const [id, hash] = vimeoId.split('/');
        return `https://player.vimeo.com/video/${id}?h=${hash}&autoplay=1`;
      }
      return `https://player.vimeo.com/video/${vimeoId}?autoplay=1`;
    }
    if (youtubeId) {
      return `https://www.youtube.com/embed/${youtubeId}?autoplay=1`;
    }
    return "";
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={`${vertical ? "max-w-sm" : "max-w-4xl"} w-full p-0 bg-black border-none rounded-md sm:rounded-md shadow-[0_30px_120px_20px_rgba(0,0,0,0.75)]`}>
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <div className="relative">
          <button
            onClick={onClose}
            aria-label="Close video"
            className="absolute -top-12 right-0 z-50 p-2 text-white hover:text-gray-300 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div className={vertical ? "aspect-[9/16] w-full overflow-hidden rounded-md" : "aspect-video w-full overflow-hidden rounded-md"}>
            {/* Lives inside DialogContent, so it remounts (and the fade restarts) each time the overlay opens. */}
            <PlayerWithPoster
              src={getEmbedUrl()}
              title={title}
              poster={poster}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VideoLightbox;
