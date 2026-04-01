import React from 'react';
import { useStore } from '../../store.js';
import { hexToRgba } from '../../utils.js';
import './SceneBlocks.css';

export default function SceneBlocks() {
  const scenes = useStore((s) => s.scenes);
  const duration = useStore((s) => s.track.duration);
  const selectScene = useStore((s) => s.selectScene);
  const setPlayhead = useStore((s) => s.setPlayhead);
  const selectedSceneId = useStore((s) => s.selectedSceneId);

  function handleClick(scene) {
    selectScene(scene.id);
    setPlayhead(scene.start);
  }

  return (
    <div className="scene-blocks">
      {scenes.map((scene) => {
        const left = (scene.start / duration) * 100;
        const width = ((scene.end - scene.start) / duration) * 100;
        return (
          <div
            key={scene.id}
            className={`scene-block ${selectedSceneId === scene.id ? 'scene-block--selected' : ''}`}
            style={{
              left: `${left}%`,
              width: `${width}%`,
              backgroundColor: hexToRgba(scene.hue, 0.08),
            }}
            onClick={() => handleClick(scene)}
            title={scene.name}
          >
            <div
              className="scene-block-bar"
              style={{ backgroundColor: scene.hue }}
            />
          </div>
        );
      })}
    </div>
  );
}
