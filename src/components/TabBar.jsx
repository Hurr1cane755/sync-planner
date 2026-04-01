import React from 'react';
import { useStore } from '../store.js';
import './TabBar.css';

const TABS = ['TIMELINE', 'SCRIPT', 'BOARD'];

export default function TabBar() {
  const activeTab = useStore((s) => s.activeTab);
  const setActiveTab = useStore((s) => s.setActiveTab);

  return (
    <nav className="tabbar">
      {TABS.map((tab) => (
        <button
          key={tab}
          className={`tabbar-tab ${activeTab === tab ? 'tabbar-tab--active' : ''}`}
          onClick={() => setActiveTab(tab)}
        >
          {tab}
        </button>
      ))}
    </nav>
  );
}
