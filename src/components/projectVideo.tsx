"use client";

// A muted, looping project preview. The still image (poster) is always
// rendered underneath, so the card never shows an empty box: the video fades
// in over it only once it is actually playing, and if the video can't load at
// all it is dropped and the image stays (with the description as alt text).
// It plays only while on screen (saves battery and bandwidth), never autoplays
// when the visitor prefers reduced motion (the image shows instead), and has a
// pause/play button: moving content over 5 seconds needs one (WCAG 2.2.2).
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
  // Becomes true at the first real frame of playback; the video stays visible
  // after that, paused or not.
  const [shown, setShown] = useState(false);
  // Both sources failed (missing file, unsupported codec, network error).
  const [failed, setFailed] = useState(false);
  // Set once the visitor presses pause/play: from then on, scrolling the
  // video into view doesn't override their choice.
  const userChose = useRef(false);

  // Detect a video that can't load. The page HTML is prerendered, so the
  // browser may give up on the sources before React attaches handlers:
  // check the state on mount, then listen natively for later failures.
  // The browser tries sources in order; an error on the last one means none
  // could be used.
  useEffect(() => {
    const video = ref.current;
    const lastSource = video?.querySelector("source:last-of-type");
    if (!video || !lastSource) return;
    const fail = () => setFailed(true);
    if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) fail();
    lastSource.addEventListener("error", fail);
    return () => lastSource.removeEventListener("error", fail);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduceMotion || failed) return;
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
  }, [reduceMotion, failed]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    userChose.current = true;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className="relative aspect-video rounded-md shadow-lg bg-black overflow-hidden">
      {/* Plain img: images are unoptimized in this static export anyway, and
          the poster URL carries a ?v= cache-buster. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        alt={failed ? label : ""}
        className="absolute inset-0 w-full h-full object-cover"
        data-test="video-fallback"
      />
      {!failed && (
        <>
          <video
            ref={ref}
            muted
            loop
            playsInline
            preload="metadata"
            poster={poster}
            aria-label={label}
            onPlaying={() => {
              setShown(true);
              setPlaying(true);
            }}
            onPause={() => setPlaying(false)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              shown ? "opacity-100" : "opacity-0"
            }`}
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
        </>
      )}
    </div>
  );
};
