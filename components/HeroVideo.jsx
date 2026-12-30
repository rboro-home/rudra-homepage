'use client';
import { useEffect, useRef, useState } from 'react';

export default function HeroVideo() {
  const v = useRef(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { v.current.pause(); setPaused(true); }
  }, []);
  return (
    <>
      <video ref={v} className="hero-video" src="/video/hero.mp4" poster="/media/hero.webp" autoPlay muted loop playsInline aria-hidden="true" onPlay={() => setPaused(false)} onPause={() => setPaused(true)} />
      <button className="hero-pause" onClick={() => (paused ? v.current.play() : v.current.pause())}>{paused ? 'Play video' : 'Pause video'}</button>
    </>
  );
}
