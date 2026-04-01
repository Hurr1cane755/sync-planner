import React, { useRef, useEffect, useCallback } from 'react';
import { useStore } from '../../store.js';
import { hexToRgba } from '../../utils.js';
import './Waveform.css';

const CANVAS_HEIGHT = 60;
const BAR_COUNT = 200;

function getBarColor(barIndex, scenes, duration) {
  const barTime = (barIndex / BAR_COUNT) * duration;
  for (const scene of scenes) {
    if (barTime >= scene.start && barTime < scene.end) {
      return scene.hue;
    }
  }
  return null;
}

export default function Waveform() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const widthRef = useRef(0);
  const waveformData = useStore((s) => s.waveformData);
  const scenes = useStore((s) => s.scenes);
  const duration = useStore((s) => s.track.duration);
  const setPlayhead = useStore((s) => s.setPlayhead);

  const drawWaveform = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    const barWidth = (w - (BAR_COUNT - 1)) / BAR_COUNT;
    const defaultColor = '#3a3a3a';

    for (let i = 0; i < BAR_COUNT; i++) {
      const x = i * (barWidth + 1);
      const amplitude = waveformData[i] || 0;
      const barH = Math.max(1, amplitude * h);
      const y = (h - barH) / 2;
      const sceneColor = getBarColor(i, scenes, duration);
      ctx.fillStyle = sceneColor || defaultColor;
      ctx.fillRect(x, y, barWidth, barH);
    }
  }, [waveformData, scenes, duration]);

  const drawPlayhead = useCallback((canvas, playhead) => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    // Redraw waveform first to clear old playhead
    drawWaveform();
    // Draw playhead line
    const x = (playhead / duration) * w;
    ctx.fillStyle = '#e8ff47';
    ctx.fillRect(Math.floor(x), 0, 1, h);
  }, [drawWaveform, duration]);

  // Full redraw when waveform or scenes change
  useEffect(() => {
    drawWaveform();
  }, [drawWaveform]);

  // Subscribe to playhead changes directly (bypasses React re-renders at 60fps)
  useEffect(() => {
    const unsub = useStore.subscribe(
      (state) => state.playhead,
      (playhead) => {
        drawPlayhead(canvasRef.current, playhead);
      }
    );
    return unsub;
  }, [drawPlayhead]);

  // ResizeObserver to handle container width changes
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.floor(entry.contentRect.width);
        if (w !== widthRef.current) {
          widthRef.current = w;
          if (canvasRef.current) {
            canvasRef.current.width = w;
            canvasRef.current.height = CANVAS_HEIGHT;
            drawWaveform();
          }
        }
      }
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [drawWaveform]);

  function onClick(e) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    setPlayhead((x / canvas.width) * duration);
  }

  return (
    <div ref={containerRef} className="waveform-container">
      <canvas
        ref={canvasRef}
        className="waveform-canvas"
        height={CANVAS_HEIGHT}
        onClick={onClick}
      />
    </div>
  );
}
