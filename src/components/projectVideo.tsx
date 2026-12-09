"use client";

// A muted, looping project preview. It plays only while on screen (saves
// battery and bandwidth), never autoplays when the visitor prefers reduced
// motion (the poster shows instead), and always has a pause/play button:
// moving content that lasts over 5 seconds needs one (WCAG 2.2.2).
import { useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Props = {
  webm: string;
  mp4: string;
  poster: string;
  label: string;
};

export const ProjectVideo = ({ webm, mp4, poster, label }: Props) => {
  const ref = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  // Set once the visitor presses pause/play: from then on, scrolling the
  // video into view doesn't override their choice.
  const userChose = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduceMotion) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (userChose.current) return;
        if (entry?.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.3 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduceMotion]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    userChose.current = true;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className="relative">
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block w-full aspect-video rounded-md shadow-lg bg-black"
      >
        <source src={webm} type="video/webm" />
        <source src={mp4} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause preview" : "Play preview"}
        data-test="video-toggle"
        className="absolute bottom-2 right-2 rounded-full bg-black/60 text-white p-2 backdrop-blur-sm hover:bg-black/80 transition-colors"
      >
        {playing ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
      </button>
    </div>
  );
};
