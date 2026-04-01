import React from 'react';
import AudioImport from './AudioImport.jsx';
import Waveform from './Waveform.jsx';
import SceneBlocks from './SceneBlocks.jsx';
import TimeScale from './TimeScale.jsx';
import SceneList from './SceneList.jsx';
import SceneEditor from './SceneEditor.jsx';
import './Timeline.css';

export default function Timeline() {
  return (
    <div className="timeline">
      <div className="timeline-top">
        <AudioImport />
      </div>
      <div className="timeline-canvas-region">
        <Waveform />
        <SceneBlocks />
        <TimeScale />
      </div>
      <div className="timeline-panel">
        <div className="timeline-panel-left">
          <SceneList />
        </div>
        <div className="timeline-panel-right">
          <SceneEditor />
        </div>
      </div>
    </div>
  );
}
