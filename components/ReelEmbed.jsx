'use client';
import { useState } from 'react';
// Instagram sets cookies, so the player loads only after a click.
export default function ReelEmbed({ url }) {
  const [on, setOn] = useState(false);
  if (on) return <iframe src={`${url}embed/`} title="Testimonial reel: people talk about our evenings" allow="encrypted-media; fullscreen; picture-in-picture" allowFullScreen />;
  return (
    <div className="reel-ask">
      <p>This video is on Instagram, which may set cookies when it loads.</p>
      <button className="pill" onClick={() => setOn(true)}>Load the video</button>
    </div>
  );
}
