'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Minus, Plus, Bell, ChevronLeft, ChevronRight } from 'lucide-react';
import { LUMEN_AVATARS, type LumenAvatar } from '../../data/assets';
import { animateEl, prefersReducedMotion, useGlidingIndicator, useRollingEffect } from '../../lib/motion';

/* ============================================================================
 * 14. QuantityStepper — Min/Max stepper with rolling numeric count
 * ============================================================================ */
export interface QuantityStepperProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  onChange?: (val: number) => void;
}

export function QuantityStepper({
  value,
  defaultValue = 3,
  min = 1,
  max = 99,
  onChange,
}: QuantityStepperProps) {
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const countRef = useRef<HTMLElement>(null);

  useRollingEffect(countRef, current);

  const update = (next: number) => {
    const clamped = Math.max(min, Math.min(max, next));
    setInternal(clamped);
    onChange?.(clamped);
  };

  return (
    <div className="lm-pill lm-row lm-stepper" role="group" aria-label="Quantity">
      <button type="button" className="lm-btn" aria-label="Decrease quantity" onClick={() => update(current - 1)}>
        <Minus />
      </button>
      <strong ref={countRef} className="lm-stepper-count">
        {current}
      </strong>
      <button type="button" className="lm-btn" aria-label="Increase quantity" onClick={() => update(current + 1)}>
        <Plus />
      </button>
    </div>
  );
}

/* ============================================================================
 * 15. NotificationBell — Pill button with unread badge & wiggle animation
 * ============================================================================ */
export interface NotificationBellProps {
  count?: number;
  defaultUnread?: boolean;
  onToggle?: (unread: boolean) => void;
}

export function NotificationBell({
  count = 3,
  defaultUnread = true,
  onToggle,
}: NotificationBellProps) {
  const [unread, setUnread] = useState(defaultUnread);
  const iconRef = useRef<HTMLSpanElement>(null);

  const handleClick = () => {
    const next = !unread;
    setUnread(next);
    onToggle?.(next);
    animateEl(iconRef.current, { rotate: ['0deg', '-22deg', '18deg', '-10deg', '0deg'] }, 420);
  };

  return (
    <button type="button" className="lm-btn lm-pill lm-bell" aria-label="Notifications" onClick={handleClick}>
      <span ref={iconRef} style={{ display: 'inline-flex' }}>
        <Bell />
      </span>
      {unread && count > 0 && <b className="lm-bell-badge">{count}</b>}
    </button>
  );
}

/* ============================================================================
 * 16. ToggleSwitch — Smooth green active track + sliding white thumb
 * ============================================================================ */
export interface ToggleSwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  label?: string;
  onChange?: (checked: boolean) => void;
}

export function ToggleSwitch({
  checked,
  defaultChecked = true,
  label = 'Enable',
  onChange,
}: ToggleSwitchProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const isChecked = checked ?? internal;

  const toggle = () => {
    const next = !isChecked;
    setInternal(next);
    onChange?.(next);
  };

  return (
    <button
      type="button"
      className="lm-btn lm-pill lm-switch"
      role="switch"
      aria-label={label}
      aria-checked={isChecked}
      aria-pressed={isChecked}
      onClick={toggle}
    />
  );
}

/* ============================================================================
 * 17. PaginationBar — 1..N pagination with gliding white pill indicator
 * ============================================================================ */
export interface PaginationBarProps {
  totalPages?: number;
  page?: number;
  defaultPage?: number;
  onChange?: (page: number) => void;
}

export function PaginationBar({
  totalPages = 6,
  page,
  defaultPage = 3,
  onChange,
}: PaginationBarProps) {
  const [internal, setInternal] = useState(defaultPage);
  const current = page ?? internal;
  const trackRef = useRef<HTMLDivElement>(null);

  useGlidingIndicator(trackRef, current);

  const select = (next: number) => {
    const wrapped = ((next - 1 + totalPages) % totalPages) + 1;
    setInternal(wrapped);
    onChange?.(wrapped);
  };

  return (
    <nav className="lm-row lm-track lm-pages" ref={trackRef} aria-label="Pagination">
      <button type="button" className="lm-btn" aria-label="Previous page" onClick={() => select(current - 1)}>
        <ChevronLeft />
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
        <button
          key={num}
          type="button"
          className="lm-btn"
          aria-pressed={num === current}
          onClick={() => select(num)}
        >
          {num}
        </button>
      ))}
      <button type="button" className="lm-btn" aria-label="Next page" onClick={() => select(current + 1)}>
        <ChevronRight />
      </button>
    </nav>
  );
}

/* ============================================================================
 * 18. AvatarStack — Overlapping portraits with Gaussian magnetic wave on hover
 * ============================================================================ */
export interface AvatarStackProps {
  avatars?: LumenAvatar[];
  maxVisible?: number;
  onSelectAvatar?: (avatar: LumenAvatar) => void;
  onSelectOverflow?: (remaining: LumenAvatar[]) => void;
}

export function AvatarStack({
  avatars = LUMEN_AVATARS,
  maxVisible = 6,
  onSelectAvatar,
  onSelectOverflow,
}: AvatarStackProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [wavePos, setWavePos] = useState<number | null>(null);

  const visible = avatars.slice(0, maxVisible);
  const overflow = avatars.slice(maxVisible);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const localX = e.clientX - rect.left - 9 - 17.5;
    setWavePos(localX / 28);
  };

  return (
    <div
      ref={containerRef}
      className="lm-row lm-people"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setWavePos(null)}
    >
      {visible.map((member, j) => {
        let style: React.CSSProperties = {};
        if (wavePos !== null) {
          const d = j - wavePos;
          const w = Math.exp(-d * d * 1.58);
          style = {
            transform: `translate(${(-d * w * 10).toFixed(2)}px, ${(-12 * w).toFixed(2)}px) scale(${(1 + 0.28 * w).toFixed(3)})`,
            zIndex: Math.round(30 * w) + 1,
          };
        }
        return (
          <button
            key={member.id}
            type="button"
            className="lm-btn lm-people-btn"
            aria-label={member.name}
            title={member.name}
            style={style}
            onClick={() => onSelectAvatar?.(member)}
          >
            <b className="lm-ava">
              <img src={member.src} alt={member.name} />
            </b>
          </button>
        );
      })}
      {overflow.length > 0 && (
        <button
          type="button"
          className="lm-btn lm-people-more"
          onClick={() => onSelectOverflow?.(overflow)}
          aria-label={`Show ${overflow.length} more people`}
        >
          +{overflow.length}
        </button>
      )}
    </div>
  );
}

/* ============================================================================
 * 19. RememberCheckbox — Custom blue rounded checkbox
 * ============================================================================ */
export interface RememberCheckboxProps {
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function RememberCheckbox({
  label = 'Remember me',
  checked,
  defaultChecked = false,
  onChange,
}: RememberCheckboxProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const isChecked = checked ?? internal;

  return (
    <label className="lm-label" style={{ alignSelf: 'flex-start' }}>
      <input
        type="checkbox"
        className="lm-checkbox"
        checked={isChecked}
        onChange={(e) => {
          setInternal(e.target.checked);
          onChange?.(e.target.checked);
        }}
      />
      <span>{label}</span>
    </label>
  );
}

/* ============================================================================
 * 20. CountdownTimer — Glass clock cards with per-unit rolling digits
 * ============================================================================ */
function ClockDigit({ value }: { value: string }) {
  const ref = useRef<HTMLElement>(null);
  useRollingEffect(ref, value);
  return (
    <b ref={ref} className="lm-card lm-clock-card">
      {value}
    </b>
  );
}

export interface CountdownTimerProps {
  initialSeconds?: number;
}

export function CountdownTimer({ initialSeconds = 8072 }: CountdownTimerProps) {
  const [secs, setSecs] = useState(initialSeconds);
  const [running, setRunning] = useState(() => !prefersReducedMotion());

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecs((s) => (s > 0 ? s - 1 : initialSeconds));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, initialSeconds]);

  const hours = String(Math.floor(secs / 3600)).padStart(2, '0');
  const mins = String(Math.floor(secs / 60) % 60).padStart(2, '0');
  const seconds = String(secs % 60).padStart(2, '0');

  return (
    <button
      type="button"
      className={`lm-btn lm-clock${!running ? ' lm-hold' : ''}`}
      aria-label="Pause or resume timer"
      onClick={() => setRunning((r) => !r)}
    >
      <span className="lm-clock-unit">
        <ClockDigit value={hours} />
        <small className="lm-small">hours</small>
      </span>
      <small className="lm-small">:</small>
      <span className="lm-clock-unit">
        <ClockDigit value={mins} />
        <small className="lm-small">min</small>
      </span>
      <small className="lm-small">:</small>
      <span className="lm-clock-unit">
        <ClockDigit value={seconds} />
        <small className="lm-small">sec</small>
      </span>
    </button>
  );
}

/* ============================================================================
 * 21. RollingPriceDisplay — Per-character rolling price readout (tabular-nums)
 * ============================================================================ */
function RollingChar({ char }: { char: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useRollingEffect(ref, char);
  return (
    <span ref={ref} className={`lm-price-char${char === '.' ? ' lm-dot' : ''}`}>
      {char}
    </span>
  );
}

export interface RollingPriceDisplayProps {
  amount: number;
  currency?: string;
  onClick?: () => void;
}

export function RollingPriceDisplay({
  amount,
  currency = '$',
  onClick,
}: RollingPriceDisplayProps) {
  const formatted = `${currency}${amount.toFixed(2)}`;
  const chars = Array.from(formatted);

  return (
    <button type="button" className="lm-btn lm-price" onClick={onClick} aria-label={`Price ${formatted}`}>
      {chars.map((ch, idx) => (
        <RollingChar key={`${chars.length}-${idx}`} char={ch} />
      ))}
    </button>
  );
}
