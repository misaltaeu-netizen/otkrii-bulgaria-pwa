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

  const text = `Събрах ${visited} от ${total} печата в Открий България и натрупах ${points} точки!`;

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
      className="neon-btn-ghost w-full mt-4 flex items-center justify-center gap-2 py-3"
    >
      {copied ? <Check size={18} /> : <Share2 size={18} />}
      {copied ? 'Копирано!' : 'Сподели прогреса'}
    </button>
  );
}
