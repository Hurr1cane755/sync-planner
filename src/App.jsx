import React, { useEffect } from 'react';
import { useStore } from './store.js';
import Header from './components/Header.jsx';
import TabBar from './components/TabBar.jsx';
import Timeline from './components/Timeline/Timeline.jsx';
import Script from './components/Script/Script.jsx';
import Board from './components/Board/Board.jsx';
import './App.css';

export default function App() {
  const activeTab = useStore((s) => s.activeTab);
  const isPlaying = useStore((s) => s.isPlaying);
  const tickPlayback = useStore((s) => s.tickPlayback);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId;
    let last = performance.now();
    const tick = (now) => {
      const delta = (now - last) / 1000;
      last = now;
      tickPlayback(delta);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, tickPlayback]);

  return (
    <div className="app">
      <Header />
      <TabBar />
      <main className="app-content">
        {activeTab === 'TIMELINE' && <Timeline />}
        {activeTab === 'SCRIPT' && <Script />}
        {activeTab === 'BOARD' && <Board />}
      </main>
    </div>
  );
}
