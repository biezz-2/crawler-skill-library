'use client';

import React, { useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, ChevronDown, Home, Heart, Folder, Bell, Search } from 'lucide-react';
import { LUMEN_PHOTOS, type LumenPhoto } from '../../data/assets';
import { animateEl, useGlidingIndicator } from '../../lib/motion';

/* ============================================================================
 * 22. OtpInput — 6-digit grouped 3+3 PIN input with paste & caret indicator
 * ============================================================================ */
export interface OtpInputProps {
  value?: string;
  defaultValue?: string;
  onChange?: (code: string) => void;
}

export function OtpInput({ value, defaultValue = '5', onChange }: OtpInputProps) {
  const [internal, setInternal] = useState(defaultValue);
  const code = (value ?? internal).slice(0, 6);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const updateCode = (next: string) => {
    const cleaned = next.replace(/\D/g, '').slice(0, 6);
    setInternal(cleaned);
    onChange?.(cleaned);
  };

  const complete = code.length === 6;

  return (
    <div className="lm-row lm-pin-row" role="group" aria-label="6-digit verification code">
      {Array.from({ length: 6 }, (_, i) => {
        const digit = code[i] ?? '';
        const isCurrent = i === code.length;
        return (
          <input
            key={i}
            ref={(el) => {
              inputRefs.current[i] = el;
            }}
            className={`lm-input lm-pin${isCurrent ? ' lm-current' : ''}${complete ? ' lm-complete' : ''}`}
            aria-label={`Digit ${i + 1}`}
            inputMode="numeric"
            placeholder=" "
            maxLength={1}
            value={digit}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) => {
              const d = e.target.value.replace(/\D/g, '').slice(-1);
              const arr = Array.from({ length: 6 }, (_, k) => code[k] ?? '');
              arr[i] = d;
              const joined = arr.join('');
              updateCode(joined);
              if (d) {
                animateEl(inputRefs.current[i], { scale: [0.91, 1.04, 1] }, 215);
                inputRefs.current[i + 1]?.focus();
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' && !digit && i > 0) {
                inputRefs.current[i - 1]?.focus();
              }
            }}
            onPaste={(e) => {
              e.preventDefault();
              const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
              updateCode(pasted);
              const targetIdx = Math.min(5, pasted.length);
              inputRefs.current[targetIdx]?.focus();
            }}
          />
        );
      })}
    </div>
  );
}

/* ============================================================================
 * 23. ProgressStepper — 3-step pill stepper with animated scale checkmarks
 * ============================================================================ */
export interface ProgressStepperProps {
  steps?: string[];
  activeStep?: number;
  defaultStep?: number;
  onChange?: (stepIndex: number) => void;
}

export function ProgressStepper({
  steps = ['Account', 'Profile', 'Review'],
  activeStep,
  defaultStep = 1,
  onChange,
}: ProgressStepperProps) {
  const [internal, setInternal] = useState(defaultStep);
  const current = activeStep ?? internal;
  const circleRefs = useRef<(HTMLElement | null)[]>([]);

  const handleSelect = (idx: number) => {
    setInternal(idx);
    onChange?.(idx);
    circleRefs.current.forEach((el) => animateEl(el, { scale: [0.75, 1] }, 260));
  };

  return (
    <div className="lm-pill lm-row lm-steps" role="group" aria-label="Progress steps">
      {steps.map((label, idx) => {
        const done = idx <= current;
        return (
          <React.Fragment key={label}>
            {idx > 0 && <i className="lm-step-line" aria-hidden="true" />}
            <button type="button" className="lm-btn" onClick={() => handleSelect(idx)}>
              <b
                ref={(el) => {
                  circleRefs.current[idx] = el;
                }}
                className={`lm-step-circle${done ? ' lm-done' : ''}`}
              >
                {done ? <Check /> : idx + 1}
              </b>
              <span>{label}</span>
            </button>
          </React.Fragment>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * 24. EmailInputCard — Glass email card with floating label & invalid outline
 * ============================================================================ */
export interface EmailInputCardProps {
  label?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (val: string) => void;
  inputRef?: React.RefObject<HTMLInputElement>;
}

export function EmailInputCard({
  label = 'Email',
  value,
  defaultValue = 'hi@lumen.app',
  onChange,
  inputRef,
}: EmailInputCardProps) {
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;

  return (
    <label className="lm-card lm-col lm-mail">
      <small className="lm-small">{label}</small>
      <input
        ref={inputRef}
        type="email"
        className="lm-input"
        value={current}
        placeholder="you@domain.com"
        onChange={(e) => {
          setInternal(e.target.value);
          onChange?.(e.target.value);
        }}
      />
    </label>
  );
}

/* ============================================================================
 * 25. PhotoCarousel — Swipeable photo carousel with glass arrows & morphing dots
 * ============================================================================ */
export interface PhotoCarouselProps {
  photos?: LumenPhoto[];
}

export function PhotoCarousel({ photos = LUMEN_PHOTOS }: PhotoCarouselProps) {
  const [slide, setSlide] = useState(0);
  const dragStartX = useRef<number | null>(null);

  const show = (next: number) => setSlide((next + photos.length) % photos.length);

  return (
    <div className="lm-full">
      <div className="lm-photo">
        <div
          className="lm-strip"
          style={{ transform: `translateX(${-slide * 100}%)` }}
          onPointerDown={(e) => {
            dragStartX.current = e.clientX;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerUp={(e) => {
            if (dragStartX.current !== null) {
              const dx = dragStartX.current - e.clientX;
              if (Math.abs(dx) > 30) show(slide + Math.sign(dx));
              dragStartX.current = null;
            }
          }}
        >
          {photos.map((p) => (
            <img key={p.id} src={p.src} alt={p.alt} draggable={false} />
          ))}
        </div>
        <button
          type="button"
          className="lm-btn lm-carousel-arrow"
          style={{ left: 10 }}
          aria-label="Previous photo"
          onClick={() => show(slide - 1)}
        >
          <ChevronLeft />
        </button>
        <button
          type="button"
          className="lm-btn lm-carousel-arrow"
          style={{ right: 10 }}
          aria-label="Next photo"
          onClick={() => show(slide + 1)}
        >
          <ChevronRight />
        </button>
      </div>
      <div className="lm-row lm-dots">
        {photos.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            className="lm-btn"
            aria-label={`Photo ${idx + 1}`}
            aria-pressed={idx === slide}
            onClick={() => show(idx)}
          />
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
 * 26. AccordionFaq — Smooth 0fr -> 1fr grid-row reveal FAQ accordion
 * ============================================================================ */
export interface FaqItem {
  question: string;
  answer: string;
}

export interface AccordionFaqProps {
  items?: FaqItem[];
  defaultOpenIndex?: number | null;
}

const DEFAULT_FAQ: FaqItem[] = [
  {
    question: 'How do the springs feel?',
    answer: 'Each control ships with a tuned response and a soft settle.',
  },
  {
    question: 'Can I theme the glass?',
    answer: 'Drag Glass tint to adjust the panel opacity.',
  },
  {
    question: 'Does it reduce motion?',
    answer: 'Yes. System motion preferences disable autoplay and transitions.',
  },
];

export function AccordionFaq({ items = DEFAULT_FAQ, defaultOpenIndex = 0 }: AccordionFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="lm-card lm-col lm-faq">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="lm-faq-item">
            <button
              type="button"
              className="lm-btn lm-spread"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
            >
              <span>{item.question}</span>
              <ChevronDown />
            </button>
            <div className={`lm-faq-body${isOpen ? ' lm-open' : ''}`}>
              <small className="lm-small">{item.answer}</small>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * 27. TravelDock — Floating backdrop-blurred tab dock + slide-up search bar
 * ============================================================================ */
const DOCK_TABS = [
  { id: 'home', label: 'Home', icon: <Home />, photoIndex: 2 },
  { id: 'saved', label: 'Saved', icon: <Heart />, photoIndex: 0 },
  { id: 'trips', label: 'Trips', icon: <Folder />, photoIndex: 1 },
  { id: 'alerts', label: 'Alerts', icon: <Bell />, photoIndex: 2 },
];

export interface TravelDockProps {
  photos?: LumenPhoto[];
}

export function TravelDock({ photos = LUMEN_PHOTOS }: TravelDockProps) {
  const [activeIdx, setActiveIdx] = useState(3);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const trackRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useGlidingIndicator(trackRef, activeIdx);

  const activePhoto = photos[DOCK_TABS[activeIdx].photoIndex % photos.length];

  const handleTab = (idx: number) => {
    setActiveIdx(idx);
    animateEl(bgRef.current, { scale: [1.12, 1] }, 410);
  };

  const toggleSearch = () => {
    setSearchOpen((prev) => {
      const next = !prev;
      if (next) {
        window.setTimeout(() => inputRef.current?.focus(), 60);
      }
      return next;
    });
  };

  return (
    <div className={`lm-photo lm-dock${searchOpen ? ' lm-open' : ''}`}>
      <img ref={bgRef} className="lm-dock-bg" src={activePhoto.src} alt={activePhoto.alt} />
      <input
        ref={inputRef}
        className="lm-input lm-pill lm-dock-search-input"
        placeholder="Search trips"
        aria-label="Search trips"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="lm-pill lm-track lm-row lm-dock-tabs" ref={trackRef}>
        {DOCK_TABS.map((tab, idx) => {
          const matches = !query || tab.label.toLowerCase().includes(query.toLowerCase());
          return (
            <button
              key={tab.id}
              type="button"
              className="lm-btn"
              aria-pressed={idx === activeIdx}
              style={{ opacity: matches ? 1 : 0.35 }}
              onClick={() => handleTab(idx)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
      <button
        type="button"
        className="lm-btn lm-pill lm-dock-search-btn"
        aria-label="Toggle search"
        onClick={toggleSearch}
      >
        <Search />
      </button>
    </div>
  );
}
