'use client';

import { Download } from 'lucide-react';

type VisitExport = {
  placeId: string;
  name: string;
  region?: string;
  category?: string;
  visitedAt?: string;
};

export default function ExportProgress({
  visitedPlaces,
  userName,
}: {
  visitedPlaces: VisitExport[];
  userName?: string | null;
}) {
  function download() {
    const data = {
      app: 'Открий България',
      exportedAt: new Date().toISOString(),
      user: userName || null,
      totalVisited: visitedPlaces.length,
      places: visitedPlaces,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `otkrii-bulgaria-progress-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  if (visitedPlaces.length === 0) return null;

  return (
    <button
      onClick={download}
      className="neon-btn-ghost w-full mt-2 flex items-center justify-center gap-2 py-3"
    >
      <Download size={18} />
      Експортирай прогреса (JSON)
    </button>
  );
}
