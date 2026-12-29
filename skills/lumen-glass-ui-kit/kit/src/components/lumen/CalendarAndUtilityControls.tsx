'use client';

import React, { useRef, useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Copy,
  Link,
  Trash2,
  Heart,
  Check,
} from 'lucide-react';
import { LUMEN_PHOTOS, type LumenPhoto } from '../../data/assets';
import { animateEl, animateRoll, useRollingEffect } from '../../lib/motion';

/* ============================================================================
 * 28. CloudStorageRing — Animated conic-gradient circular progress card
 * ============================================================================ */
export interface CloudStorageRingProps {
  usedGb?: number;
  totalGb?: number;
  onClick?: () => void;
}

export function CloudStorageRing({
  usedGb = 168,
  totalGb = 200,
  onClick,
}: CloudStorageRingProps) {
  const pct = Math.min(100, Math.round((usedGb / totalGb) * 100));

  return (
    <button type="button" className="lm-btn lm-card lm-cloud" onClick={onClick}>
      <strong className="lm-cloud-ring" style={{ '--p': `${pct}%` } as React.CSSProperties}>
        <b className="lm-cloud-inner">{pct}%</b>
      </strong>
      <span>
        Cloud space
        <br />
        <small className="lm-small">
          {usedGb} of {totalGb} GB
        </small>
      </span>
    </button>
  );
}

/* ============================================================================
 * 29. TagPills — Removable & addable tag pills (up to maxTags)
 * ============================================================================ */
export interface TagPillsProps {
  tags?: string[];
  maxTags?: number;
  onRemove?: (index: number) => void;
  onRequestAdd?: () => void;
}

export function TagPills({
  tags = ['Swift', 'Glass'],
  maxTags = 3,
  onRemove,
  onRequestAdd,
}: TagPillsProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  const handleRemove = (idx: number) => {
    onRemove?.(idx);
    animateEl(wrapRef.current, { translate: ['5px 0', '0 0'] }, 300);
  };

  return (
    <div ref={wrapRef} className="lm-row lm-tags">
      {tags.map((tag, idx) => (
        <button
          key={`${tag}-${idx}`}
          type="button"
          className="lm-btn lm-pill"
          aria-label={`Remove ${tag}`}
          onClick={() => handleRemove(idx)}
        >
          <span>{tag}</span>
          <X />
        </button>
      ))}
      {tags.length < maxTags && (
        <button type="button" className="lm-btn lm-pill" onClick={onRequestAdd}>
          + Add
        </button>
      )}
    </div>
  );
}

/* ============================================================================
 * 30. MonthCalendar — Interactive month calendar with slide transition
 * ============================================================================ */
const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

export interface MonthCalendarProps {
  initialYear?: number;
  initialMonth?: number; // 0-indexed
  onSelectDate?: (date: Date) => void;
}

export function MonthCalendar({
  initialYear = 2027,
  initialMonth = 0,
  onSelectDate,
}: MonthCalendarProps) {
  const [monthOffset, setMonthOffset] = useState(initialMonth);
  const [selectedByMonth, setSelectedByMonth] = useState<Record<number, number>>({});
  const gridRef = useRef<HTMLDivElement>(null);

  const date = new Date(initialYear, monthOffset, 1);
  const monthLabel = date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
  const daysInMonth = new Date(initialYear, monthOffset + 1, 0).getDate();
  const firstDayCol = date.getDay() + 1;

  const shiftMonth = (dir: number) => {
    setMonthOffset((m) => m + dir);
    animateEl(gridRef.current, { translate: [`${dir * 28}px 0`, '0 0'], opacity: [0.25, 1] }, 380);
  };

  const selectDay = (day: number, el: HTMLButtonElement) => {
    setSelectedByMonth((prev) => ({ ...prev, [monthOffset]: day }));
    animateEl(el, { scale: [0.75, 1] }, 280);
    onSelectDate?.(new Date(initialYear, monthOffset, day));
  };

  return (
    <div className="lm-card lm-col lm-cal">
      <div className="lm-row lm-spread">
        <span style={{ marginRight: 'auto' }}>{monthLabel}</span>
        <button type="button" className="lm-btn" aria-label="Previous month" onClick={() => shiftMonth(-1)}>
          <ChevronLeft />
        </button>
        <button type="button" className="lm-btn" aria-label="Next month" onClick={() => shiftMonth(1)}>
          <ChevronRight />
        </button>
      </div>
      <div ref={gridRef} className="lm-days">
        {WEEKDAYS.map((w) => (
          <small key={w} className="lm-small">
            {w}
          </small>
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => (
          <button
            key={day}
            type="button"
            className="lm-btn"
            style={day === 1 ? { gridColumn: firstDayCol } : undefined}
            aria-pressed={selectedByMonth[monthOffset] === day}
            onClick={(e) => selectDay(day, e.currentTarget)}
          >
            {day}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
 * 31. ShareSheetTrigger — Toggle sheet pill button with applied feedback
 * ============================================================================ */
export interface ShareSheetTriggerProps {
  label?: string;
  feedbackLabel?: string | null;
  onClick?: () => void;
}

export function ShareSheetTrigger({
  label = 'Toggle sheet',
  feedbackLabel = null,
  onClick,
}: ShareSheetTriggerProps) {
  const isActive = Boolean(feedbackLabel);
  return (
    <button
      type="button"
      className={`lm-btn lm-pill lm-sheet-btn${isActive ? ' lm-active' : ''}`}
      onClick={onClick}
    >
      {feedbackLabel ?? label}
    </button>
  );
}

/* ============================================================================
 * 32. ContextActionMenu — Gliding hover menu (Rename, Duplicate, Copy link, Delete)
 * ============================================================================ */
export interface ContextActionMenuProps {
  deleted?: boolean;
  onRename?: () => void;
  onDuplicate?: () => void;
  onCopyLink?: () => void;
  onToggleDelete?: () => void;
}

export function ContextActionMenu({
  deleted = false,
  onRename,
  onDuplicate,
  onCopyLink,
  onToggleDelete,
}: ContextActionMenuProps) {
  const [hoverRect, setHoverRect] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [dupLabel, setDupLabel] = useState('Duplicate');
  const [copyLabel, setCopyLabel] = useState('Copy link');

  const handleHover = (el: HTMLButtonElement) => {
    setHoverRect({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
  };

  const triggerDup = () => {
    onDuplicate?.();
    setDupLabel('Duplicated');
    window.setTimeout(() => setDupLabel('Duplicate'), 1450);
  };

  const triggerCopy = () => {
    onCopyLink?.();
    setCopyLabel('✓ Copied');
    window.setTimeout(() => setCopyLabel('Copy link'), 1450);
  };

  return (
    <div className="lm-card lm-col lm-menu" onMouseLeave={() => setHoverRect(null)}>
      {hoverRect && (
        <span
          className="lm-menu-hover-pill"
          aria-hidden="true"
          style={{
            left: hoverRect.x,
            top: hoverRect.y,
            width: hoverRect.w,
            height: hoverRect.h,
          }}
        />
      )}
      <button
        type="button"
        className="lm-btn"
        style={{ background: 'transparent' }}
        onMouseEnter={(e) => handleHover(e.currentTarget)}
        onClick={onRename}
      >
        <Pencil />
        <span>Rename</span>
        <small className="lm-small">⌘R</small>
      </button>
      <button
        type="button"
        className="lm-btn"
        style={{ background: 'transparent' }}
        onMouseEnter={(e) => handleHover(e.currentTarget)}
        onClick={triggerDup}
      >
        <Copy />
        <span>{dupLabel}</span>
        <small className="lm-small">⌘D</small>
      </button>
      <button
        type="button"
        className="lm-btn"
        style={{ background: 'transparent' }}
        onMouseEnter={(e) => handleHover(e.currentTarget)}
        onClick={triggerCopy}
      >
        <Link />
        <span>{copyLabel}</span>
        <small className="lm-small">⌘L</small>
      </button>
      <button
        type="button"
        className="lm-btn lm-menu-danger"
        style={{ background: 'transparent' }}
        onMouseEnter={(e) => handleHover(e.currentTarget)}
        onClick={onToggleDelete}
      >
        <Trash2 />
        <span>{deleted ? 'Undo delete' : 'Delete'}</span>
        {!deleted && <small className="lm-small">⌘⌫</small>}
      </button>
    </div>
  );
}

/* ============================================================================
 * 33. PhotoStackDeck — 3 stacked tilted cards that pop & cycle on click
 * ============================================================================ */
export interface PhotoStackDeckProps {
  photos?: LumenPhoto[];
}

export function PhotoStackDeck({ photos = LUMEN_PHOTOS }: PhotoStackDeckProps) {
  const [topIdx, setTopIdx] = useState(1);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);

  const cycle = () => {
    const next = (topIdx + 1) % photos.length;
    setTopIdx(next);
    animateEl(imgRefs.current[next], { translate: ['0 0', '0 -15px', '0 0'] }, 410);
  };

  return (
    <button type="button" className="lm-btn lm-stack" aria-label="Next photo" onClick={cycle}>
      {photos.map((p, i) => {
        const j = (i - topIdx + photos.length) % photos.length;
        const k = [0, -1, 1][j] ?? 0;
        return (
          <img
            key={p.id}
            ref={(el) => {
              imgRefs.current[i] = el;
            }}
            src={p.src}
            alt={p.alt}
            style={{
              transform: `translate(${k * 19}px, ${j ? 5 : 0}px) rotate(${k * 11}deg) scale(${j ? 0.86 : 1})`,
              zIndex: j ? 1 : 3,
            }}
          />
        );
      })}
    </button>
  );
}

/* ============================================================================
 * 34. LikeButton — Heart fill + pop scale + rolling Like <-> Liked text
 * ============================================================================ */
export interface LikeButtonProps {
  liked?: boolean;
  defaultLiked?: boolean;
  onChange?: (liked: boolean) => void;
}

export function LikeButton({ liked, defaultLiked = false, onChange }: LikeButtonProps) {
  const [internal, setInternal] = useState(defaultLiked);
  const isLiked = liked ?? internal;
  const labelRef = useRef<HTMLSpanElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);

  useRollingEffect(labelRef, isLiked);

  const toggle = () => {
    const next = !isLiked;
    setInternal(next);
    onChange?.(next);
    animateEl(iconRef.current, { scale: [1, 1.5, 1] }, 410);
  };

  return (
    <button
      type="button"
      className="lm-btn lm-pill lm-like"
      aria-pressed={isLiked}
      onClick={toggle}
    >
      <span ref={iconRef} style={{ display: 'inline-flex' }}>
        <Heart />
      </span>
      <span ref={labelRef}>{isLiked ? 'Liked' : 'Like'}</span>
    </button>
  );
}

/* ============================================================================
 * 35. CopyCommandPill — CLI command pill with clipboard copy & icon morph
 * ============================================================================ */
export interface CopyCommandPillProps {
  command?: string;
  onCopied?: (command: string) => void;
}

export function CopyCommandPill({
  command = 'swift run glass-kit',
  onCopied,
}: CopyCommandPillProps) {
  const [copied, setCopied] = useState(false);
  const iconRef = useRef<HTMLSpanElement>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
    } catch {
      // Fallback still shows visual feedback
    }
    setCopied(true);
    onCopied?.(command);
    animateEl(iconRef.current, { scale: [0.5, 1] }, 290);
    animateRoll(iconRef.current, 240);
    window.setTimeout(() => setCopied(false), 1450);
  };

  return (
    <button
      type="button"
      className={`lm-btn lm-pill lm-spread lm-copy${copied ? ' lm-active' : ''}`}
      onClick={handleCopy}
    >
      <span>
        <span style={{ color: '#08969f' }}>$</span> {command}
      </span>
      <span ref={iconRef} style={{ display: 'inline-flex' }}>
        {copied ? <Check /> : <Copy />}
      </span>
    </button>
  );
}
