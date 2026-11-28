'use client';

import { useState } from 'react';
import { Share2, Check } from 'lucide-react';

export default function ShareProgress({
  visited,
  total,
  points,
}: {
  visited: number;
  total: number;
  points: number;
}) {
  const [copied, setCopied] = useState(false);

  const text = `Открих ${visited} от ${total} места в България и натрупах ${points} точки в Открий България! 🗺️`;

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Открий България',
          text,
          url: window.location.origin,
        });
        return;
      } catch {
        // user cancelled or not supported
      }
    }
    try {
      await navigator.clipboard.writeText(text + ' ' + window.location.origin);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert(text);
    }
  }

  return (
    <button
      onClick={share}
      className="w-full mt-4 flex items-center justify-center gap-2 py-3 rounded-xl border border-primary text-primary font-medium active:scale-[0.98] transition-transform bg-primary/5"
    >
      {copied ? <Check size={18} /> : <Share2 size={18} />}
      {copied ? 'Копирано!' : 'Сподели прогреса'}
    </button>
  );
}
