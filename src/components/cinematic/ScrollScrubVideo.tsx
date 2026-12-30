'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export interface ScrollScrubVideoProps {
  videoId: string;
  src: string;
  poster: string;
  triggerRef: React.RefObject<HTMLElement | null>;
  reducedMotion: boolean;
  progressBarRef?: React.RefObject<HTMLDivElement | null>;
}

/**
 * Scroll-controlled HTML5 video player synchronized directly to GSAP ScrollTrigger
 * progress (`video.currentTime = progress * video.duration`).
 * Never autoplays; pauses on idle, reverses on scroll-up, holds final frame at end.
 */
export function ScrollScrubVideo({
  videoId,
  src,
  poster,
  triggerRef,
  reducedMotion,
  progressBarRef,
}: ScrollScrubVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    const video = videoRef.current;
    const triggerEl = triggerRef.current;
    if (!video || !triggerEl) return;

    setStatus('loading');
    let destroyed = false;
    let rafId = 0;
    let duration = 0;
    let targetProgress = 0;
    let needsSeek = false;

    const ensurePaused = () => {
      if (!video.paused) {
        video.pause();
      }
    };

    const clampToSeekable = (t: number): number => {
      if (video.seekable && video.seekable.length > 0) {
        const minT = video.seekable.start(0);
        const maxT = Math.max(minT, video.seekable.end(video.seekable.length - 1) - 0.001);
        return Math.min(maxT, Math.max(minT, t));
      }
      return Math.min(Math.max(0, duration - 0.001), Math.max(0, t));
    };

    const applySeekIfReady = () => {
      if (destroyed || reducedMotion) return;
      if (duration <= 0 || video.readyState < 1) return;

      const desiredTime = clampToSeekable(targetProgress * duration);
      if (!video.seeking && Math.abs(video.currentTime - desiredTime) > 0.012) {
        video.currentTime = desiredTime;
        needsSeek = false;
      }
    };

    const scheduleSeek = () => {
      if (rafId || destroyed || reducedMotion) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        applySeekIfReady();
        if (needsSeek && !destroyed) {
          scheduleSeek();
        }
      });
    };

    const onLoadedMetadata = () => {
      if (destroyed) return;
      duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      ensurePaused();
      setStatus('ready');
      needsSeek = true;
      scheduleSeek();
    };

    const onCanPlay = () => {
      if (destroyed) return;
      ensurePaused();
      setStatus('ready');
      applySeekIfReady();
    };

    const onSeeked = () => {
      if (destroyed) return;
      ensurePaused();
      if (needsSeek) {
        scheduleSeek();
      }
    };

    const onError = () => {
      if (destroyed) return;
      setStatus('error');
    };

    const onVisibilityChange = () => {
      if (destroyed) return;
      ensurePaused();
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden && needsSeek) {
        scheduleSeek();
      }
    };

    video.addEventListener('loadedmetadata', onLoadedMetadata);
    video.addEventListener('canplay', onCanPlay);
    video.addEventListener('seeked', onSeeked);
    video.addEventListener('play', ensurePaused);
    video.addEventListener('error', onError);
    document.addEventListener('visibilitychange', onVisibilityChange);

    if (video.readyState >= 1) {
      onLoadedMetadata();
    }

    const st = ScrollTrigger.create({
      trigger: triggerEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        targetProgress = Math.min(1, Math.max(0, self.progress));
        if (progressBarRef?.current) {
          progressBarRef.current.style.transform = `scaleX(${targetProgress.toFixed(4)})`;
        }
        if (reducedMotion) return;
        needsSeek = true;
        applySeekIfReady();
        if (needsSeek) {
          scheduleSeek();
        }
      },
    });

    ScrollTrigger.refresh();

    return () => {
      destroyed = true;
      st.kill();
      if (rafId) window.cancelAnimationFrame(rafId);
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      video.removeEventListener('canplay', onCanPlay);
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('play', ensurePaused);
      video.removeEventListener('error', onError);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      ensurePaused();
    };
  }, [videoId, src, triggerRef, reducedMotion, progressBarRef]);

  return (
    <div className="scrub-video-frame" data-video-id={videoId} data-status={status}>
      <video
        ref={videoRef}
        key={videoId}
        src={src}
        poster={poster}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        className="scrub-video-el"
      />
      {status === 'loading' ? (
        <div className="scrub-video-loading" aria-live="polite">
          Loading sequence…
        </div>
      ) : null}
      {status === 'error' ? (
        <div className="scrub-video-error" role="status">
          Unable to load video sequence.
        </div>
      ) : null}
    </div>
  );
}

