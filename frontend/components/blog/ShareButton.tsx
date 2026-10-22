"use client";

import React, { useState } from "react";
import { Share2, Check } from "lucide-react";

interface ShareButtonProps {
    url?: string;
    title?: string;
}

export default function ShareButton({ url, title }: ShareButtonProps) {
    const [copied, setCopied] = useState(false);

    const handleShare = async () => {
        const shareUrl = url || (typeof window !== "undefined" ? window.location.href : "");
        if (typeof navigator !== "undefined" && navigator.clipboard) {
            try {
                await navigator.clipboard.writeText(shareUrl);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            } catch {
                // Clipboard write failed
            }
        }
    };

    return (
        <button
            type="button"
            onClick={handleShare}
            aria-label="Share article"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-elevated)] text-[var(--color-text)] transition-colors cursor-pointer shadow-sm"
        >
            {copied ? (
                <>
                    <Check size={14} className="text-emerald-500" />
                    <span>Link Copied!</span>
                </>
            ) : (
                <>
                    <Share2 size={14} />
                    <span>Share Article</span>
                </>
            )}
        </button>
    );
}
