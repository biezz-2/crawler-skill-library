'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Upload, File as FileIcon, CheckCircle2, AlertCircle } from 'lucide-react';
import { LUMEN_AVATARS } from '../../data/assets';
import { animateEl, prefersReducedMotion, useRollingEffect } from '../../lib/motion';

/* ============================================================================
 * 3. UploadProgressCard — Live animated upload progress card (click to pause/resume)
 * ============================================================================ */
export interface UploadProgressCardProps {
  initialProgress?: number;
  totalPhotos?: number;
  autoAdvance?: boolean;
}

export function UploadProgressCard({
  initialProgress = 64,
  totalPhotos = 24,
  autoAdvance = true,
}: UploadProgressCardProps) {
  const [progress, setProgress] = useState(initialProgress);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!autoAdvance || paused || prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : Math.min(100, prev + 2)));
    }, 340);
    return () => window.clearInterval(id);
  }, [autoAdvance, paused]);

  const uploadedCount = Math.floor((progress / 100) * totalPhotos);
  const title = paused ? 'Upload paused' : progress === 100 ? 'Photos uploaded' : 'Uploading photos';
  const subtitle =
    `${uploadedCount} of ${totalPhotos} photos` +
    (paused ? ' · paused' : progress === 100 ? ' · complete' : ', a minute left');

  const handleClick = () => {
    if (progress === 100) {
      setProgress(0);
      setPaused(false);
    } else {
      setPaused((p) => !p);
    }
  };

  return (
    <button type="button" className="lm-btn lm-card lm-col lm-upload" onClick={handleClick}>
      <span className="lm-row lm-spread">
        <i>{title}</i>
        <small className="lm-small" style={{ fontVariantNumeric: 'tabular-nums' }}>
          {progress}%
        </small>
      </span>
      <div className="lm-progress-track" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
        <div className="lm-progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <small className="lm-small" style={{ textAlign: 'left' }}>
        {subtitle}
      </small>
    </button>
  );
}

/* ============================================================================
 * 4. TeamTable — Sortable team table with smooth row slide animation
 * ============================================================================ */
export interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  status: 'Active' | 'Invited';
  updated: string;
}

export interface TeamTableProps {
  members?: TeamMember[];
  onSelectMember?: (member: TeamMember) => void;
}

const DEFAULT_MEMBERS: TeamMember[] = [
  { id: '0', name: LUMEN_AVATARS[0].name, avatar: LUMEN_AVATARS[0].src, status: 'Active', updated: '4m ago' },
  { id: '1', name: LUMEN_AVATARS[1].name, avatar: LUMEN_AVATARS[1].src, status: 'Invited', updated: '2h ago' },
  { id: '2', name: LUMEN_AVATARS[2].name, avatar: LUMEN_AVATARS[2].src, status: 'Active', updated: '5d ago' },
];

export function TeamTable({ members = DEFAULT_MEMBERS, onSelectMember }: TeamTableProps) {
  const [reversed, setReversed] = useState(false);
  const rowsRef = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);

  const ordered = reversed ? [...members].reverse() : members;

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    const container = rowsRef.current;
    if (!container) return;
    Array.from(container.children).forEach((child, i) => {
      animateEl(child, { translate: [`0 ${(1 - i) * 32}px`, '0 0'] }, 410);
    });
  }, [reversed]);

  return (
    <div className="lm-card lm-col lm-table-card">
      <button
        type="button"
        className="lm-btn lm-table-row lm-gray"
        onClick={() => setReversed((r) => !r)}
        aria-label="Sort by updated time"
      >
        <small className="lm-small">Name</small>
        <small className="lm-small">Status</small>
        <span style={{ display: 'flex', justifyContent: 'flex-end', fontSize: 12 }}>
          {reversed ? '↓' : '↑'} Updated
        </span>
      </button>
      <div ref={rowsRef} style={{ width: '100%' }}>
        {ordered.map((member) => (
          <button
            key={member.id}
            type="button"
            className="lm-btn lm-table-row"
            onClick={() => onSelectMember?.(member)}
          >
            <span className="lm-table-name">
              <b className="lm-ava">
                <img src={member.avatar} alt="" />
              </b>
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{member.name}</span>
            </span>
            <em className={member.status === 'Invited' ? 'lm-badge-invited' : 'lm-badge-active'}>
              {member.status}
            </em>
            <small className="lm-small">{member.updated}</small>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
 * 5. FileDropzone — Drag & drop / file picker with PNG/HEIC <= 10MB validation
 * ============================================================================ */
export interface FileDropzoneProps {
  onFileSelect?: (result: { name: string; valid: boolean }) => void;
  inputRef?: React.RefObject<HTMLInputElement>;
}

export function FileDropzone({ onFileSelect, inputRef }: FileDropzoneProps) {
  const [dragOver, setDragOver] = useState(false);

  const handleFile = (file?: File | null) => {
    if (!file) return;
    const valid = /\.(png|heic)$/i.test(file.name) && file.size <= 10_000_000;
    onFileSelect?.({
      name: valid ? file.name : 'Choose PNG or HEIC ≤ 10 MB',
      valid,
    });
  };

  return (
    <div className="lm-card lm-drop-card">
      <label
        className={`lm-label lm-drop${dragOver ? ' lm-over' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFile(e.dataTransfer.files[0]);
        }}
      >
        <Upload />
        <span>Drop files to upload</span>
        <small className="lm-small">PNG or HEIC up to 10 MB</small>
        <input
          ref={inputRef}
          hidden
          type="file"
          accept=".png,.heic"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </label>
    </div>
  );
}

/* ============================================================================
 * 6. FileStatusPill — Rolling filename pill with success/error status icon
 * ============================================================================ */
export interface FileStatusPillProps {
  fileName: string;
  valid?: boolean;
  onClick?: () => void;
}

export function FileStatusPill({ fileName, valid = true, onClick }: FileStatusPillProps) {
  const nameRef = useRef<HTMLSpanElement>(null);
  useRollingEffect(nameRef, fileName);

  return (
    <button type="button" className="lm-btn lm-pill lm-file-pill" onClick={onClick}>
      <FileIcon />
      <span ref={nameRef} className="lm-file-name">
        {fileName}
      </span>
      {valid ? (
        <CheckCircle2 style={{ color: '#1cb867' }} />
      ) : (
        <AlertCircle style={{ color: '#e53935' }} />
      )}
    </button>
  );
}
