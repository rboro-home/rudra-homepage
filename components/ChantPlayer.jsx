'use client';
import { useEffect, useRef, useState } from 'react';
import { wave } from '../lib/content';

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export default function ChantPlayer() {
  const audio = useRef(null);
  const [on, setOn] = useState(false);
  const [t, setT] = useState(0);
  const [len, setLen] = useState(52);
  useEffect(() => {
    if (!on) return;
    let id;
    const tick = () => { setT(audio.current?.currentTime || 0); id = requestAnimationFrame(tick); };
    tick();
    return () => cancelAnimationFrame(id);
  }, [on]);
  const seek = (v) => { audio.current.currentTime = v; setT(v); };
  return (
    <section className="chant" aria-label="Listen to a chant">
      <button className="play" onClick={() => (on ? audio.current.pause() : audio.current.play())} aria-label={on ? 'Pause the chant' : 'Play the chant'}>
        <svg viewBox="0 0 24 24" aria-hidden="true">{on ? <path d="M7 5h4v14H7zM13 5h4v14h-4z" /> : <path d="M8 4.5v15l12-7.5z" />}</svg>
      </button>
      <div className="chant-body">
        <p><strong>Vasudevaya</strong><span>{on || t ? `${clock(t)} of ${clock(len)}` : 'Press play and hum along'}</span></p>
        <div className="bars">
          {wave.map((h, i) => <i key={i} className={i / wave.length < t / len ? 'lit' : ''} style={{ height: `${h * 100}%` }} />)}
          <input type="range" min="0" max={len} step="0.1" value={t} onChange={(e) => seek(Number(e.target.value))} aria-label="Position in the chant" />
        </div>
      </div>
      <audio ref={audio} src="/media/chant.mp3" preload="none" onPlay={() => setOn(true)} onPause={() => setOn(false)} onEnded={() => setT(0)} onLoadedMetadata={(e) => setLen(e.currentTarget.duration)} />
    </section>
  );
}
