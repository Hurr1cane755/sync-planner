import React from 'react';
import { useStore } from '../../store.js';
import { formatTime } from '../../utils.js';
import './SceneList.css';

export default function SceneList() {
  const scenes = useStore((s) => s.scenes);
  const selectedSceneId = useStore((s) => s.selectedSceneId);
  const selectScene = useStore((s) => s.selectScene);
  const setPlayhead = useStore((s) => s.setPlayhead);

  function handleClick(scene) {
    selectScene(scene.id);
    setPlayhead(scene.start);
  }

  return (
    <ul className="scene-list">
      {scenes.map((scene) => (
        <li
          key={scene.id}
          className={`scene-list-row ${selectedSceneId === scene.id ? 'scene-list-row--selected' : ''}`}
          onClick={() => handleClick(scene)}
        >
          <div
            className="scene-list-bar"
            style={{ backgroundColor: scene.hue }}
          />
          <div className="scene-list-info">
            <span className="scene-list-name">{scene.name}</span>
            <span className="scene-list-time">{formatTime(scene.start)}</span>
          </div>
          <span className="scene-list-status">{scene.status}</span>
        </li>
      ))}
    </ul>
  );
}
