'use client';
import React, { useRef, useState } from 'react';
import { PanelLeft, Home, Inbox, Folder, Settings, List, Columns3, CalendarRange } from 'lucide-react';
import { useGlidingIndicator } from '../../lib/motion';

export interface SidebarItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}
export interface SidebarNavProps {
  items?: SidebarItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  defaultCollapsed?: boolean;
}
const DEFAULT_SIDEBAR_ITEMS: SidebarItem[] = [
  { id: 'home', label: 'Home', icon: <Home /> },
  { id: 'inbox', label: 'Inbox', icon: <Inbox /> },
  { id: 'projects', label: 'Projects', icon: <Folder /> },
  { id: 'settings', label: 'Settings', icon: <Settings /> },
];
export function SidebarNav({ items = DEFAULT_SIDEBAR_ITEMS, value, defaultValue = 'inbox', onChange, defaultCollapsed = false }: SidebarNavProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const activeId = value ?? internal;
  const activeIndex = Math.max(0, items.findIndex((item) => item.id === activeId));
  const trackRef = useRef<HTMLDivElement>(null);
  useGlidingIndicator(trackRef, `${activeId}-${collapsed}`);
  const lineWidths = [0, 1, 2].map((j) => `${48 + ((activeIndex + 1) * 37 + j * 23) % 53}%`);
  return (
    <div className="lm-card lm-nav">
      <div className="lm-nav-side lm-track" ref={trackRef}>
        <button type="button" className="lm-btn" aria-label="Toggle preview panel" onClick={() => setCollapsed((c) => !c)}>
          <PanelLeft />
        </button>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="lm-btn"
            aria-pressed={item.id === activeId}
            onClick={() => {
              setInternal(item.id);
              onChange?.(item.id);
            }}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>
      {!collapsed && (
        <div className="lm-nav-lines" aria-hidden="true">
          {lineWidths.map((w, idx) => (
            <i key={idx} style={{ width: w }} />
          ))}
        </div>
      )}
    </div>
  );
}

export interface SegmentedOption {
  id: string;
  label: string;
  icon?: React.ReactNode;
}
export interface SegmentedControlProps {
  options?: SegmentedOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
}
const DEFAULT_SEGMENTS: SegmentedOption[] = [
  { id: 'list', label: 'List', icon: <List /> },
  { id: 'board', label: 'Board', icon: <Columns3 /> },
  { id: 'timeline', label: 'Timeline', icon: <CalendarRange /> },
];
export function SegmentedControl({ options = DEFAULT_SEGMENTS, value, defaultValue = 'timeline', onChange }: SegmentedControlProps) {
  const [internal, setInternal] = useState(defaultValue);
  const activeId = value ?? internal;
  const trackRef = useRef<HTMLDivElement>(null);
  useGlidingIndicator(trackRef, activeId);
  return (
    <div className="lm-row lm-track lm-seg lm-gray" ref={trackRef} role="group" aria-label="View switcher">
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          className="lm-btn"
          aria-pressed={opt.id === activeId}
          onClick={() => {
            setInternal(opt.id);
            onChange?.(opt.id);
          }}
        >
          {opt.icon}
          {opt.label}
        </button>
      ))}
    </div>
  );
}
