import React from 'react';
import { useStore } from '../../store.js';
import { hexToRgba } from '../../utils.js';
import './SceneEditor.css';

const SHOT_TYPES = ['Wide', 'Medium', 'Close-up', 'Macro', 'POV'];
const EMOTIONS = ['宁静', '惊喜', '温暖', '紧张', '释然', '怀念', '激动', '悲伤'];
const STATUSES = ['规划中', '拍摄中', '剪辑中', '完成'];

export default function SceneEditor() {
  const scenes = useStore((s) => s.scenes);
  const selectedSceneId = useStore((s) => s.selectedSceneId);
  const updateScene = useStore((s) => s.updateScene);

  const scene = scenes.find((s) => s.id === selectedSceneId);

  if (!scene) {
    return (
      <div className="scene-editor scene-editor--empty">
        <span className="scene-editor-placeholder">SELECT A SCENE TO EDIT</span>
      </div>
    );
  }

  function update(patch) {
    updateScene(scene.id, patch);
  }

  return (
    <div
      className="scene-editor"
      style={{ '--scene-hue': scene.hue, '--scene-hue-dim': hexToRgba(scene.hue, 0.08) }}
    >
      <div className="scene-editor-header">
        <div className="scene-editor-bar" style={{ backgroundColor: scene.hue }} />
        <input
          className="scene-editor-title"
          value={scene.name}
          onChange={(e) => update({ name: e.target.value })}
          placeholder="Scene name"
        />
      </div>

      <div className="scene-editor-body">
        <textarea
          className="scene-editor-desc"
          value={scene.description}
          onChange={(e) => update({ description: e.target.value })}
          placeholder="Description..."
        />

        <div className="scene-editor-section">
          <span className="scene-editor-label">SHOT</span>
          <div className="scene-editor-tags">
            {SHOT_TYPES.map((type) => (
              <button
                key={type}
                className={`scene-tag ${scene.shotType === type ? 'scene-tag--active' : ''}`}
                onClick={() => update({ shotType: type })}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="scene-editor-section">
          <span className="scene-editor-label">EMOTION</span>
          <div className="scene-editor-tags">
            {EMOTIONS.map((em) => (
              <button
                key={em}
                className={`scene-tag ${scene.emotion === em ? 'scene-tag--active' : ''}`}
                onClick={() => update({ emotion: em })}
              >
                {em}
              </button>
            ))}
          </div>
        </div>

        <div className="scene-editor-section">
          <span className="scene-editor-label">STATUS</span>
          <div className="scene-editor-tags">
            {STATUSES.map((st) => (
              <button
                key={st}
                className={`scene-tag ${scene.status === st ? 'scene-tag--active' : ''}`}
                onClick={() => update({ status: st })}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
