'use client';

import { useState } from 'react';
import { Share2, Check } from 'lucide-react';

export default function SharePlace({
  name,
  url,
}: {
  name: string;
  url: string;
}) {
  const [copied, setCopied] = useState(false);

  const text = `Разгледай ${name} в Открий България! 🗺️\n${url}`;

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title: name, text, url });
        return;
      } catch {
        // потребителят е отказал или не се поддържа – падаме към копиране
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <button
      onClick={share}
      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary border border-primary rounded-xl active:bg-green-50 transition-colors"
      aria-label={`Сподели ${name}`}
    >
      {copied ? <Check size={16} /> : <Share2 size={16} />}
      {copied ? 'Копирано!' : 'Сподели мястото'}
    </button>
  );
}
