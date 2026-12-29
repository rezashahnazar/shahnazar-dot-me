"use client";

import { motionEvent, paused } from "@/pulse/preference";

import { useEffect, type RefObject } from "react";

interface Props {
  /** File name in public/clips, without its ending. */
  name: string;
  loop?: boolean;
  className?: string;
  videoRef?: RefObject<HTMLVideoElement | null>;
  onEnded?: () => void;
}

/** A silent cut from a film: AV1 where the browser can, H.264 everywhere else. Loads nothing by itself. */
export function Clip({ name, loop = true, className, videoRef, onEnded }: Props) {
  return (
    <video
      ref={videoRef}
      muted
      playsInline
      loop={loop}
      preload="none"
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden="true"
      tabIndex={-1}
      onEnded={onEnded}
      className={className}
    >
      <source src={`/clips/${name}.av1.mp4`} type='video/mp4; codecs="av01.0.05M.10"' />
      <source src={`/clips/${name}.mp4`} type='video/mp4; codecs="avc1.640028"' />
    </video>
  );
}

/** Whether this visitor wants footage at all. */
export const allowed = () =>
  !paused() &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
  !(navigator as { connection?: { saveData?: boolean } }).connection?.saveData;

export function play(video: HTMLVideoElement | null) {
  if (video && allowed()) video.play().catch(() => {});
}

/** Plays while enough of the picture is on screen. */
export function useAmbient(ref: RefObject<HTMLVideoElement | null>, share = 0.35, enabled = true) {
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (!enabled) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (visible && allowed()) play(video);
      else video.pause();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= share;
        sync();
      },
      { threshold: share },
    );
    observer.observe(video);
    window.addEventListener(motionEvent, sync);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener(motionEvent, sync);
      motion.removeEventListener("change", sync);
      video.pause();
    };
  }, [ref, share, enabled]);
}
