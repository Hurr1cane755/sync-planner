import React from 'react';
import { useStore } from '../../store.js';
import { formatTimecode } from '../../utils.js';
import './Script.css';

export default function Script() {
  const scenes = useStore((s) => s.scenes);
  const updateScene = useStore((s) => s.updateScene);

  return (
    <div className="script">
      <table className="script-table">
        <thead>
          <tr>
            <th className="script-th script-th--narrow">TIMECODE</th>
            <th className="script-th">SCENE</th>
            <th className="script-th">SHOT</th>
            <th className="script-th">EMOTION</th>
            <th className="script-th script-th--wide">NOTE</th>
          </tr>
        </thead>
        <tbody>
          {scenes.map((scene) => (
            <tr key={scene.id} className="script-row">
              <td className="script-td">
                <div className="script-row-inner">
                  <div
                    className="script-color-bar"
                    style={{ backgroundColor: scene.hue }}
                  />
                  <span className="script-timecode">{formatTimecode(scene.start)}</span>
                </div>
              </td>
              <td className="script-td">
                <span className="script-scene-name">{scene.name}</span>
              </td>
              <td className="script-td">
                <span className="script-cell-text">{scene.shotType}</span>
              </td>
              <td className="script-td">
                <span className="script-cell-text">{scene.emotion}</span>
              </td>
              <td className="script-td">
                <input
                  className="script-note-input"
                  value={scene.note}
                  onChange={(e) => updateScene(scene.id, { note: e.target.value })}
                  placeholder="—"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
