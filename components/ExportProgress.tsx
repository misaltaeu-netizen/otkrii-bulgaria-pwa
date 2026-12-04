'use client';

import { useState } from 'react';
import { Download, Check, FileText } from 'lucide-react';

type Place = {
  id: string;
  name: string;
  visited: boolean;
  region?: string;
  category?: string;
  stamp?: string;
};

export default function ExportProgress({
  places,
  points,
  displayName,
}: {
  places: Place[];
  points: number;
  displayName?: string;
}) {
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const visited = places.filter((p) => p.visited);
  const total = places.length;
  const dateStr = new Date().toLocaleDateString('bg-BG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  function buildText(): string {
    const lines: string[] = [
      'Открий България – моят прогрес',
      displayName ? `Пътешественик: ${displayName}` : '',
      `Дата: ${dateStr}`,
      `Печати: ${visited.length} / ${total}`,
      `Точки: ${points}`,
      '',
      'Посетени места:',
    ].filter(Boolean) as string[];

    if (visited.length === 0) {
      lines.push('(все още няма посещения)');
    } else {
      const sorted = [...visited].sort((a, b) => a.name.localeCompare(b.name, 'bg'));
      sorted.forEach((p, i) => {
        const stamp = p.stamp ? `№${p.stamp} ` : '';
        const region = p.region ? ` (${p.region})` : '';
        lines.push(`${i + 1}. ${stamp}${p.name}${region}`);
      });
    }

    lines.push('');
    lines.push('https://otkrii-bulgaria-pwa.vercel.app');
    return lines.join('\n');
  }

  async function copyText() {
    const text = buildText();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        alert(text);
      }
    }
  }

  function downloadTxt() {
    const text = buildText();
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `otkrii-bulgaria-progres-${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  }

  return (
    <div className="glass rounded-2xl p-4 mb-4">
      <h2 className="font-semibold text-sm mb-2 flex items-center gap-1.5">
        <FileText size={16} className="text-primary" />
        Експорт на прогреса
      </h2>
      <p className="text-xs text-muted mb-3">
        Копирай или изтегли списък с посетените места ({visited.length} от {total}).
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={copyText}
          className="neon-btn-ghost px-3 py-2 text-sm inline-flex items-center gap-1.5"
        >
          {copied ? <Check size={16} /> : <FileText size={16} />}
          {copied ? 'Копирано!' : 'Копирай текст'}
        </button>
        <button
          type="button"
          onClick={downloadTxt}
          className="neon-btn-ghost px-3 py-2 text-sm inline-flex items-center gap-1.5"
        >
          {downloaded ? <Check size={16} /> : <Download size={16} />}
          {downloaded ? 'Изтеглено!' : 'Изтегли .txt'}
        </button>
      </div>
    </div>
  );
}
