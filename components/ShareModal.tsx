"use client";

import { useEffect, useState } from "react";
import { X, Copy, Check, Share2, Flame } from "lucide-react";

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
  day: number;
  streak: number;
  college: string;
  shareText: string;
}

export default function ShareModal({ open, onClose, day, streak, college, shareText }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setCanShare(typeof navigator !== "undefined" && !!navigator.share);
  }, []);

  useEffect(() => {
    if (!open) setCopied(false);
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — the text is still visible to select manually.
    }
  }

  async function handleShare() {
    try {
      await navigator.share({ text: shareText });
    } catch {
      // User cancelled or Web Share API failed — copy remains the fallback.
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label="Share your progress"
      onClick={onClose}
    >
      <div
        className="animate-scale-in w-full max-w-md rounded-t-2xl border border-border bg-surface p-5 sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-semibold text-foreground">Share your progress</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="focus-ring flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:text-foreground"
          >
            <X size={18} />
          </button>
        </div>

        {/* Streak banner preview */}
        <div className="mt-4 overflow-hidden rounded-xl border border-border-strong bg-gradient-to-br from-surface-muted to-surface p-5 text-center">
          <div className="flex items-center justify-center gap-2 text-streak">
            <Flame size={22} />
            <span className="text-2xl font-bold text-foreground">Day {day} Complete</span>
          </div>
          <p className="mt-2 text-[13px] font-medium text-foreground">
            {streak}-Day Streak at {college}
          </p>
          <p className="mt-1 text-[11px] uppercase tracking-wider text-muted">
            ABTalks 60-Day Challenge
          </p>
        </div>

        {/* Formatted post text */}
        <div className="mt-4 rounded-xl border border-border bg-background p-3.5">
          <p className="whitespace-pre-line text-[13px] leading-relaxed text-muted">{shareText}</p>
        </div>

        <div className="mt-4 flex flex-col gap-2.5">
          <button
            onClick={handleCopy}
            className="focus-ring tap-target flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-[14px] font-semibold text-accent-foreground transition-transform active:scale-[0.98]"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied for LinkedIn" : "Copy for LinkedIn"}
          </button>
          {canShare && (
            <button
              onClick={handleShare}
              className="focus-ring tap-target flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-[14px] font-medium text-foreground"
            >
              <Share2 size={16} /> Share
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
