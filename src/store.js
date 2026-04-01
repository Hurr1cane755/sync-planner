import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';

const FAKE_WAVEFORM = Array.from({ length: 200 }, (_, i) =>
  0.2 + 0.6 * Math.abs(Math.sin(i * 0.18)) * (0.5 + 0.5 * Math.sin(i * 0.07 + 1.2))
);

const INITIAL_SCENES = [
  { id: 1, name: '序幕', start: 0,   end: 35,  hue: '#5DCAA5', shotType: 'Wide',     emotion: '宁静', status: '规划中', description: '', note: '' },
  { id: 2, name: '遇见', start: 35,  end: 80,  hue: '#EF9F27', shotType: 'Close-up', emotion: '惊喜', status: '规划中', description: '', note: '' },
  { id: 3, name: '相处', start: 80,  end: 130, hue: '#378ADD', shotType: 'Medium',   emotion: '温暖', status: '规划中', description: '', note: '' },
  { id: 4, name: '冲突', start: 130, end: 170, hue: '#D4537E', shotType: 'Close-up', emotion: '紧张', status: '规划中', description: '', note: '' },
  { id: 5, name: '和解', start: 170, end: 215, hue: '#7F77DD', shotType: 'Medium',   emotion: '释然', status: '规划中', description: '', note: '' },
  { id: 6, name: '尾声', start: 215, end: 245, hue: '#5DCAA5', shotType: 'Wide',     emotion: '怀念', status: '规划中', description: '', note: '' },
];

export const useStore = create(
  subscribeWithSelector((set, get) => ({
    track: {
      name: 'One Last Kiss',
      artist: 'Hikaru Utada',
      duration: 245,
    },

    playhead: 0,
    isPlaying: false,

    activeTab: 'TIMELINE',

    audioBuffer: null,
    audioFileName: null,
    waveformData: FAKE_WAVEFORM,

    selectedSceneId: 1,
    scenes: INITIAL_SCENES,

    // Actions
    setActiveTab: (tab) => set({ activeTab: tab }),

    setPlayhead: (seconds) => {
      const { track } = get();
      set({ playhead: Math.max(0, Math.min(seconds, track.duration)) });
    },

    startPlayback: () => set({ isPlaying: true }),

    stopPlayback: () => set({ isPlaying: false }),

    tickPlayback: (delta) => set((state) => {
      const next = state.playhead + delta;
      if (next >= state.track.duration) {
        return { playhead: state.track.duration, isPlaying: false };
      }
      return { playhead: next };
    }),

    setAudioBuffer: (buffer, fileName) => set({ audioBuffer: buffer, audioFileName: fileName }),

    setWaveformData: (data) => set({ waveformData: data }),

    selectScene: (id) => set({ selectedSceneId: id }),

    updateScene: (id, patch) => set((state) => ({
      scenes: state.scenes.map((s) => s.id === id ? { ...s, ...patch } : s),
    })),
  }))
);
