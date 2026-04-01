import React, { useRef, useState } from 'react';
import { useStore } from '../../store.js';
import './AudioImport.css';

export default function AudioImport() {
  const audioFileName = useStore((s) => s.audioFileName);
  const setAudioBuffer = useStore((s) => s.setAudioBuffer);
  const setWaveformData = useStore((s) => s.setWaveformData);
  const [isDragging, setIsDragging] = useState(false);
  const [isDecoding, setIsDecoding] = useState(false);
  const inputRef = useRef(null);

  async function processFile(file) {
    if (!file || !file.type.startsWith('audio/')) return;
    setIsDecoding(true);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const buffer = await ctx.decodeAudioData(arrayBuffer);
      ctx.close();

      const channelData = buffer.getChannelData(0);
      const n = channelData.length;
      const bucketSize = Math.floor(n / 200);
      const rms = Array.from({ length: 200 }, (_, i) => {
        const start = i * bucketSize;
        const end = start + bucketSize;
        let sum = 0;
        for (let j = start; j < end; j++) {
          sum += channelData[j] * channelData[j];
        }
        return Math.sqrt(sum / bucketSize);
      });
      const max = Math.max(...rms) || 1;
      const normalized = rms.map((v) => v / max);

      setAudioBuffer(buffer, file.name);
      setWaveformData(normalized);
    } catch (err) {
      console.error('Audio decode failed:', err);
    } finally {
      setIsDecoding(false);
    }
  }

  function onDrop(e) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    processFile(file);
  }

  function onDragOver(e) {
    e.preventDefault();
    setIsDragging(true);
  }

  function onDragLeave() {
    setIsDragging(false);
  }

  function onChange(e) {
    processFile(e.target.files[0]);
  }

  return (
    <div
      className={`audio-import ${isDragging ? 'audio-import--dragging' : ''}`}
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept="audio/*"
        onChange={onChange}
        style={{ display: 'none' }}
      />
      <span className="audio-import-label">
        {isDecoding
          ? 'DECODING...'
          : audioFileName
            ? audioFileName
            : 'DROP AUDIO'}
      </span>
    </div>
  );
}
