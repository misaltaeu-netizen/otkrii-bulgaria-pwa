import { ChevronDown } from 'lucide-react';
import type { PlaceDetails as Details } from '@/lib/catalog';

const SECTIONS: { key: keyof Details; title: string; icon: string }[] = [
  { key: 'history', title: 'История', icon: '📜' },
  { key: 'significance', title: 'Значение и символика', icon: '🏛️' },
  { key: 'legends', title: 'Легенди и мистика', icon: '🌙' },
  { key: 'miracles', title: 'Чудеса и чудотворни истории', icon: '✨' },
  { key: 'facts', title: 'Любопитни факти', icon: '💡' },
  { key: 'tips', title: 'Съвет за посетителя', icon: '🧭' },
];

export default function PlaceDetails({ details }: { details?: Details }) {
  if (!details) return null;
  const present = SECTIONS.filter((s) => (details[s.key]?.length ?? 0) > 0);
  if (present.length === 0) return null;

  return (
    <section className="mb-5 space-y-2" aria-label="Подробности за мястото">
      {present.map((s, i) => (
        <details
          key={s.key}
          className="group bg-white border border-gray-100 rounded-xl shadow-sm open:shadow"
          open={i === 0}
        >
          <summary className="flex items-center justify-between gap-2 px-4 py-3 cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden">
            <span className="font-medium text-gray-900">
              <span className="mr-2" aria-hidden="true">
                {s.icon}
              </span>
              {s.title}
            </span>
            <ChevronDown
              size={18}
              className="text-gray-400 transition-transform group-open:rotate-180 shrink-0"
              aria-hidden="true"
            />
          </summary>
          <ul className="px-4 pb-4 space-y-2 text-sm text-gray-700 leading-relaxed">
            {details[s.key]!.map((item, j) => (
              <li key={j} className="flex gap-2">
                <span className="text-primary shrink-0" aria-hidden="true">
                  •
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </section>
  );
}
