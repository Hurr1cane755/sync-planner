import React from 'react';
import { useStore } from '../../store.js';
import { formatTime } from '../../utils.js';
import './TimeScale.css';

export default function TimeScale() {
  const duration = useStore((s) => s.track.duration);
  const points = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
    time: t * duration,
    pct: t * 100,
  }));

  return (
    <div className="time-scale">
      {points.map((p) => (
        <span
          key={p.pct}
          className="time-scale-label"
          style={{ left: `${p.pct}%` }}
        >
          {formatTime(p.time)}
        </span>
      ))}
    </div>
  );
}
