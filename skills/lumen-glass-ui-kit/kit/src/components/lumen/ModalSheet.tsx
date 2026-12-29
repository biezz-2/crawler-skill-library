'use client';
import React, { useEffect, useRef } from 'react';
import { animateEl } from '../../lib/motion';

export interface ModalSheetProps {
  open: boolean;
  title: string;
  sheet?: boolean;
  actionLabel?: string;
  onAction?: () => void;
  onClose: () => void;
  children: React.ReactNode;
}

export function ModalSheet({ open, title, sheet = false, actionLabel, onAction, onClose, children }: ModalSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open) {
      if (!dlg.open) dlg.showModal();
      animateEl(dlg, { translate: ['0 65px', '0 0'], opacity: [0.5, 1] }, 380);
    } else if (dlg.open) {
      dlg.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className={`lm-dialog${sheet ? ' lm-sheet' : ''}`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <h2 style={{ margin: '0 0 10px 0', fontSize: 18, fontWeight: 650 }}>{title}</h2>
      <div style={{ marginBottom: 20, lineHeight: 1.5 }}>{children}</div>
      <div className="lm-row">
        <button type="button" className="lm-btn lm-pill" onClick={onClose}>
          {actionLabel ? 'Cancel' : 'Done'}
        </button>
        {actionLabel && (
          <button
            type="button"
            className="lm-btn lm-pill lm-blue"
            onClick={() => {
              onAction?.();
              onClose();
            }}
          >
            {actionLabel}
          </button>
        )}
      </div>
    </dialog>
  );
}
