'use client';

import React, { useRef, useState } from 'react';
import { Plane, Wifi, Radio, Link2, Sun, Volume2, ArrowRight } from 'lucide-react';
import { useGlassTint } from './GlassTintContext';
import { animateRoll, useRollingEffect } from '../../lib/motion';

/* ============================================================================
 * 7. GlassTintSlider — Horizontal slider dynamically updating --lumen-glass
 * ============================================================================ */
export interface GlassTintSliderProps {
  label?: string;
  value?: number;
  onChange?: (val: number) => void;
}

export function GlassTintSlider({ label = 'Glass tint', value, onChange }: GlassTintSliderProps) {
  const ctx = useGlassTint();
  const current = value ?? ctx.tint;

  const handleChange = (next: number) => {
    ctx.setTint(next);
    onChange?.(next);
  };

  return (
    <div className="lm-full">
      <div className="lm-row lm-spread">
        <span>{label}</span>
        <small className="lm-small" style={{ fontVariantNumeric: 'tabular-nums' }}>
          {current}%
        </small>
      </div>
      <input
        aria-label={label}
        type="range"
        min={0}
        max={100}
        value={current}
        className="lm-range"
        style={{ '--p': `${current}%` } as React.CSSProperties}
        onChange={(e) => handleChange(Number(e.target.value))}
      />
    </div>
  );
}

/* ============================================================================
 * 8. ActionPillPair — Cancel / Save Changes with width-locked rolling feedback
 * ============================================================================ */
export interface ActionPillPairProps {
  cancelLabel?: string;
  saveLabel?: string;
  savedLabel?: string;
  onCancel?: () => void;
  onSave?: () => void;
}

export function ActionPillPair({
  cancelLabel = 'Cancel',
  saveLabel = 'Save changes',
  savedLabel = '✓ Saved',
  onCancel,
  onSave,
}: ActionPillPairProps) {
  const ctx = useGlassTint();
  const [savedFeedback, setSavedFeedback] = useState(false);
  const saveRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<number | null>(null);

  const handleCancel = () => {
    ctx.resetTint();
    onCancel?.();
  };

  const handleSave = () => {
    ctx.saveTint();
    onSave?.();
    setSavedFeedback(true);
    animateRoll(saveRef.current);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setSavedFeedback(false), 1450);
  };

  return (
    <div className="lm-row lm-full">
      <button type="button" className="lm-btn lm-pill lm-gray" onClick={handleCancel}>
        {cancelLabel}
      </button>
      <button
        ref={saveRef}
        type="button"
        className="lm-btn lm-pill lm-blue"
        style={{ minWidth: 124 }}
        onClick={handleSave}
      >
        {savedFeedback ? savedLabel : saveLabel}
      </button>
    </div>
  );
}

/* ============================================================================
 * 9. ControlCenterGrid — 2x2 circular toggles with colored active glow
 * ============================================================================ */
export interface ControlCenterGridProps {
  defaultActive?: [boolean, boolean, boolean, boolean];
  onToggle?: (index: number, active: boolean) => void;
}

const CONTROL_ITEMS = [
  { id: 'plane', label: 'Airplane mode', color: '#ff9f00', icon: <Plane /> },
  { id: 'wifi', label: 'Wi-Fi', color: '#008fff', icon: <Wifi /> },
  { id: 'radio', label: 'AirDrop / Radio', color: '#008fff', icon: <Radio /> },
  { id: 'link', label: 'Personal Hotspot', color: '#28ca66', icon: <Link2 /> },
];

export function ControlCenterGrid({
  defaultActive = [true, true, false, true],
  onToggle,
}: ControlCenterGridProps) {
  const [active, setActive] = useState<boolean[]>(defaultActive);

  const toggle = (idx: number) => {
    setActive((prev) => {
      const next = [...prev];
      next[idx] = !next[idx];
      onToggle?.(idx, next[idx]);
      return next;
    });
  };

  return (
    <div className="lm-card lm-controls">
      {CONTROL_ITEMS.map((item, idx) => (
        <button
          key={item.id}
          type="button"
          className="lm-btn"
          aria-label={item.label}
          aria-pressed={active[idx]}
          style={{ '--c': item.color } as React.CSSProperties}
          onClick={() => toggle(idx)}
        >
          {item.icon}
        </button>
      ))}
    </div>
  );
}

/* ============================================================================
 * 10 & 11. BrightnessSlider & VolumeSlider — Vertical filled glass columns
 * ============================================================================ */
export interface VerticalSliderProps {
  value?: number;
  defaultValue?: number;
  onChange?: (val: number) => void;
  accentColor?: string;
  label?: string;
  icon?: React.ReactNode;
}

export function VerticalGlassSlider({
  value,
  defaultValue = 68,
  onChange,
  accentColor = 'orange',
  label = 'Level',
  icon,
}: VerticalSliderProps) {
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;

  const handleChange = (v: number) => {
    setInternal(v);
    onChange?.(v);
  };

  return (
    <label
      className="lm-label lm-vert"
      style={{ color: accentColor, '--p': `${current}%` } as React.CSSProperties}
    >
      {icon}
      <input
        aria-label={label}
        type="range"
        min={0}
        max={100}
        value={current}
        onChange={(e) => handleChange(Number(e.target.value))}
      />
    </label>
  );
}

export function BrightnessSlider(props: Omit<VerticalSliderProps, 'icon' | 'accentColor' | 'label'>) {
  return (
    <VerticalGlassSlider
      defaultValue={68}
      accentColor="#ff9500"
      label="Brightness"
      icon={<Sun />}
      {...props}
    />
  );
}

export function VolumeSlider(props: Omit<VerticalSliderProps, 'icon' | 'accentColor' | 'label'>) {
  return (
    <VerticalGlassSlider
      defaultValue={39}
      accentColor="#0987dd"
      label="Volume"
      icon={<Volume2 />}
      {...props}
    />
  );
}

/* ============================================================================
 * 12. GetStartedButton — Pill CTA button with arrow icon
 * ============================================================================ */
export interface GetStartedButtonProps {
  label?: string;
  onClick?: () => void;
}

export function GetStartedButton({ label = 'Get started', onClick }: GetStartedButtonProps) {
  return (
    <button type="button" className="lm-btn lm-pill lm-start-btn" onClick={onClick}>
      <span>{label}</span>
      <ArrowRight />
    </button>
  );
}

/* ============================================================================
 * 13. PublishButton — Rolling Publish <-> Published ✓ toggle pill
 * ============================================================================ */
export interface PublishButtonProps {
  published?: boolean;
  defaultPublished?: boolean;
  onChange?: (published: boolean) => void;
}

export function PublishButton({
  published,
  defaultPublished = false,
  onChange,
}: PublishButtonProps) {
  const [internal, setInternal] = useState(defaultPublished);
  const isPublished = published ?? internal;
  const textRef = useRef<HTMLSpanElement>(null);

  useRollingEffect(textRef, isPublished);

  const toggle = () => {
    const next = !isPublished;
    setInternal(next);
    onChange?.(next);
  };

  return (
    <button
      type="button"
      className="lm-btn lm-pill lm-blue lm-publish-btn"
      aria-pressed={isPublished}
      onClick={toggle}
    >
      <span ref={textRef}>{isPublished ? 'Published ✓' : 'Publish'}</span>
    </button>
  );
}
