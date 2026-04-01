import React from 'react';
import { useStore } from '../../store.js';
import { formatTime } from '../../utils.js';
import './Board.css';

const COLUMNS = [
  { id: '规划中', color: '#707070' },
  { id: '拍摄中', color: '#EF9F27' },
  { id: '剪辑中', color: '#378ADD' },
  { id: '完成',   color: '#5DCAA5' },
];

export default function Board() {
  const scenes = useStore((s) => s.scenes);
  const selectScene = useStore((s) => s.selectScene);
  const setActiveTab = useStore((s) => s.setActiveTab);
  const updateScene = useStore((s) => s.updateScene);

  function handleCardClick(scene) {
    selectScene(scene.id);
    setActiveTab('TIMELINE');
  }

  return (
    <div className="board">
      {COLUMNS.map((col) => {
        const colScenes = scenes.filter((s) => s.status === col.id);
        return (
          <div key={col.id} className="board-col">
            <div className="board-col-header">
              <span className="board-col-title" style={{ color: col.color }}>{col.id}</span>
              <div className="board-col-line" style={{ backgroundColor: col.color }} />
            </div>
            <div className="board-col-cards">
              {colScenes.map((scene) => (
                <div
                  key={scene.id}
                  className="board-card"
                  onClick={() => handleCardClick(scene)}
                >
                  <div className="board-card-header">
                    <div
                      className="board-card-bar"
                      style={{ backgroundColor: scene.hue }}
                    />
                    <span className="board-card-name">{scene.name}</span>
                  </div>
                  <div className="board-card-meta">
                    <span className="board-card-emotion">{scene.emotion}</span>
                    <span className="board-card-shot">{scene.shotType}</span>
                  </div>
                  <span className="board-card-time">
                    {formatTime(scene.start)} – {formatTime(scene.end)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
