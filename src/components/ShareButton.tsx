'use client';

import React, { useState } from 'react';
import { Share2, Check } from 'lucide-react';
import { incrementShareClicks } from '@/data/mockData';

interface ShareButtonProps {
  title: string;
  text: string;
  url?: string;
  className?: string;
}

/**
 * A reusable share button that leverages Web Share API or falls back to Clipboard Copy.
 * 
 * @param {ShareButtonProps} props The props of the component.
 */
export default function ShareButton({
  title,
  text,
  url,
  className = '',
}: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    incrementShareClicks();
    
    // Fallback URL to current location if not specified
    const shareUrl = url || (typeof window !== 'undefined' ? window.location.href : '');

    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text,
          url: shareUrl,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      // Fallback: Copy to clipboard
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy text: ', err);
      }
    }
  };

  return (
    <button
      onClick={handleShare}
      className={`inline-flex items-center justify-center p-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 hover:text-brand-orange-500 hover:bg-brand-orange-50 hover:border-brand-orange-200 transition-all duration-300 transform active:scale-95 cursor-pointer shadow-sm ${className}`}
      title="Compartilhar"
      aria-label="Compartilhar item ou cardápio"
    >
      {copied ? (
        <span className="flex items-center gap-1 text-xs font-medium text-brand-orange-600">
          <Check size={16} className="text-brand-orange-500" />
          Copiado!
        </span>
      ) : (
        <Share2 size={18} />
      )}
    </button>
  );
}
