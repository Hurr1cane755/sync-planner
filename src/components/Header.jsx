import React from 'react';
import { useStore } from '../store.js';
import { formatPlayhead, formatTime } from '../utils.js';
import './Header.css';

export default function Header() {
  const track = useStore((s) => s.track);
  const playhead = useStore((s) => s.playhead);
  const isPlaying = useStore((s) => s.isPlaying);
  const startPlayback = useStore((s) => s.startPlayback);
  const stopPlayback = useStore((s) => s.stopPlayback);

  return (
    <header className="header">
      <div className="header-left">
        <div className="header-top-row">
          <span className="header-brand">SYNC</span>
          <span className="header-sep">/</span>
          <span className="header-track-name">{track.name}</span>
        </div>
        <div className="header-bottom-row">
          <span className="header-artist">{track.artist}</span>
          <span className="header-dot">·</span>
          <span className="header-duration">{formatTime(track.duration)}</span>
        </div>
      </div>

      <div className="header-right">
        <button
          className="header-play-btn"
          onClick={isPlaying ? stopPlayback : startPlayback}
          aria-label={isPlaying ? 'Stop' : 'Play'}
        >
          {isPlaying ? '■' : '▶'}
        </button>
        <span className="header-time">{formatPlayhead(playhead)}</span>
      </div>
    </header>
  );
}
