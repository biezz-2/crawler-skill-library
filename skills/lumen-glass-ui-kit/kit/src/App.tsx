import React, { useEffect, useRef, useState } from 'react';
import {
  GlassTintProvider,
  ModalSheet,
  SidebarNav,
  SegmentedControl,
  UploadProgressCard,
  TeamTable,
  FileDropzone,
  FileStatusPill,
  GlassTintSlider,
  ActionPillPair,
  ControlCenterGrid,
  BrightnessSlider,
  VolumeSlider,
  GetStartedButton,
  PublishButton,
  QuantityStepper,
  NotificationBell,
  ToggleSwitch,
  PaginationBar,
  AvatarStack,
  RememberCheckbox,
  CountdownTimer,
  RollingPriceDisplay,
  OtpInput,
  ProgressStepper,
  EmailInputCard,
  PhotoCarousel,
  AccordionFaq,
  TravelDock,
  CloudStorageRing,
  TagPills,
  MonthCalendar,
  ShareSheetTrigger,
  ContextActionMenu,
  PhotoStackDeck,
  LikeButton,
  CopyCommandPill,
  type TeamMember,
} from './components/lumen';

interface ActiveModal {
  title: string;
  body: React.ReactNode;
  sheet?: boolean;
  actionLabel?: string;
  onAction?: () => void;
}

function LumenBoard() {
  const boardRef = useRef<HTMLElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);

  // Connected cross-component state
  const [qty, setQty] = useState(3);
  const [fileState, setFileState] = useState({ name: 'moodboard.heic', valid: true });
  const [deletedName, setDeletedName] = useState<string | null>(null);
  const [activeStep, setActiveStep] = useState(1);
  const [tags, setTags] = useState<string[]>(['Swift', 'Glass']);
  const [sheetFeedback, setSheetFeedback] = useState<string | null>(null);
  const [modal, setModal] = useState<ActiveModal | null>(null);

  // Responsive viewport scaling for 1430x960 4-column showcase board
  useEffect(() => {
    const fit = () => {
      const el = boardRef.current;
      if (!el) return;
      if (window.innerWidth > 950) {
        const scale = Math.min(window.innerWidth / 1450, window.innerHeight / 970, 1);
        el.style.zoom = String(scale);
      } else {
        el.style.zoom = '1';
      }
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  const openRenameModal = () => {
    let draft = fileState.name;
    setModal({
      title: 'Rename',
      body: (
        <input
          type="text"
          maxLength={32}
          defaultValue={fileState.name}
          autoFocus
          onChange={(e) => {
            draft = e.target.value;
          }}
        />
      ),
      actionLabel: 'Save',
      onAction: () => {
        if (draft.trim()) setFileState({ name: draft.trim(), valid: true });
      },
    });
  };

  const openAddTagModal = () => {
    let draft = '';
    setModal({
      title: 'Add tag',
      body: (
        <input
          type="text"
          maxLength={10}
          placeholder="Design"
          autoFocus
          onChange={(e) => {
            draft = e.target.value;
          }}
        />
      ),
      actionLabel: 'Add',
      onAction: () => {
        const label = draft.trim() || 'Design';
        setTags((prev) => (prev.length < 3 ? [...prev, label] : prev));
      },
    });
  };

  const openShareSheet = () => {
    setModal({
      title: 'Share project',
      sheet: true,
      body: (
        <div>
          <p style={{ margin: '0 0 14px 0' }}>Choose who can view this project.</p>
          <label className="lm-label" style={{ justifyContent: 'flex-start' }}>
            <input type="checkbox" className="lm-checkbox" defaultChecked />
            <span>Anyone with the link</span>
          </label>
        </div>
      ),
      actionLabel: 'Apply',
      onAction: () => {
        setSheetFeedback('Applied');
        window.setTimeout(() => setSheetFeedback(null), 1450);
      },
    });
  };

  return (
    <div className="lm-root" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <main
        ref={boardRef}
        className="lm-board"
        style={{
          margin: 'auto',
          width: 1430,
          minHeight: 960,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 55,
          padding: '24px 0',
        }}
      >
        {/* COLUMN 1 (345px) — Navigation, Segmented View, Upload Progress, Team Table, Dropzone + File Pill */}
        <section
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: 886,
            width: 345,
          }}
        >
          <SidebarNav />
          <SegmentedControl />
          <UploadProgressCard />
          <TeamTable
            onSelectMember={(member: TeamMember) =>
              setModal({
                title: member.name,
                body: `${member.status} · ${member.updated}`,
              })
            }
          />
          <div className="lm-drop-wrap">
            <FileDropzone
              inputRef={fileInputRef}
              onFileSelect={(res) => {
                setDeletedName(null);
                setFileState(res);
              }}
            />
            <FileStatusPill
              fileName={fileState.name}
              valid={fileState.valid}
              onClick={() => fileInputRef.current?.click()}
            />
          </div>
        </section>

        {/* COLUMN 2 (270px) — Glass Tint, Cancel/Save, Control Center, Sliders, CTAs, Stepper, Bell, Switch, Pagination, Avatars, Checkbox, Timer, Price */}
        <section
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: 886,
            width: 270,
          }}
        >
          <GlassTintSlider />
          <ActionPillPair />
          <div className="lm-row lm-spread">
            <ControlCenterGrid />
            <BrightnessSlider />
            <VolumeSlider />
          </div>
          <div className="lm-row lm-spread">
            <GetStartedButton
              onClick={() =>
                setModal({
                  title: 'Get started',
                  body: 'Set up your profile with the email shown on the board.',
                  actionLabel: 'Continue',
                  onAction: () => {
                    setActiveStep(1);
                    emailInputRef.current?.focus();
                  },
                })
              }
            />
            <PublishButton />
          </div>
          <div className="lm-row lm-spread">
            <QuantityStepper value={qty} onChange={setQty} />
            <NotificationBell />
            <ToggleSwitch />
          </div>
          <PaginationBar />
          <AvatarStack
            onSelectAvatar={(member) =>
              setModal({
                title: member.name,
                body: 'Workspace member',
              })
            }
            onSelectOverflow={(rest) =>
              setModal({
                title: 'More people',
                body: rest.map((m) => m.name).join(' · '),
              })
            }
          />
          <RememberCheckbox />
          <CountdownTimer />
          <RollingPriceDisplay amount={qty * 21.65} />
        </section>

        {/* COLUMN 3 (270px) — OTP Input, Progress Stepper, Email Card, Photo Carousel, FAQ Accordion, Travel Dock */}
        <section
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: 886,
            width: 270,
          }}
        >
          <OtpInput />
          <ProgressStepper activeStep={activeStep} onChange={setActiveStep} />
          <EmailInputCard inputRef={emailInputRef} />
          <PhotoCarousel />
          <div style={{ width: 300 }}>
            <AccordionFaq />
          </div>
          <div style={{ width: 300 }}>
            <TravelDock />
          </div>
        </section>

        {/* COLUMN 4 (300px) — Cloud Storage Ring, Tag Pills, Month Calendar, Share Sheet, Context Menu, Photo Stack + Like, Copy Command */}
        <section
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: 886,
            width: 300,
          }}
        >
          <CloudStorageRing
            usedGb={168}
            totalGb={200}
            onClick={() =>
              setModal({
                title: 'Cloud space',
                body: '32 GB available · 168 GB used',
              })
            }
          />
          <TagPills
            tags={tags}
            onRemove={(idx) => setTags((prev) => prev.filter((_, i) => i !== idx))}
            onRequestAdd={openAddTagModal}
          />
          <MonthCalendar />
          <ShareSheetTrigger feedbackLabel={sheetFeedback} onClick={openShareSheet} />
          <ContextActionMenu
            deleted={Boolean(deletedName)}
            onRename={openRenameModal}
            onDuplicate={() =>
              setFileState((prev) => ({
                name: prev.name.replace(/(\.\w+)?$/, ' copy$1'),
                valid: true,
              }))
            }
            onCopyLink={() => {
              navigator.clipboard?.writeText(`${window.location.href.split('#')[0]}#file`).catch(() => {});
            }}
            onToggleDelete={() => {
              if (deletedName) {
                setFileState({ name: deletedName, valid: true });
                setDeletedName(null);
              } else {
                setDeletedName(fileState.name);
                setFileState({ name: 'Removed', valid: false });
              }
            }}
          />
          <div className="lm-row lm-spread">
            <PhotoStackDeck />
            <LikeButton />
          </div>
          <CopyCommandPill />
        </section>
      </main>

      <ModalSheet
        open={Boolean(modal)}
        title={modal?.title ?? ''}
        sheet={modal?.sheet}
        actionLabel={modal?.actionLabel}
        onAction={modal?.onAction}
        onClose={() => setModal(null)}
      >
        {modal?.body}
      </ModalSheet>
    </div>
  );
}

export default function App() {
  return (
    <GlassTintProvider initialTint={72}>
      <LumenBoard />
    </GlassTintProvider>
  );
}
