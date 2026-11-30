import Link from 'next/link';

type StampPlace = {
  id: string;
  name: string;
  stamp: string;
  visited: boolean;
};

export default function StampBook({
  places,
  layout = 'grid',
}: {
  places: StampPlace[];
  layout?: 'grid' | 'strip';
}) {
  const stamps = places
    .filter((p) => p.stamp)
    .slice()
    .sort((a, b) => Number(a.stamp) - Number(b.stamp));

  if (layout === 'strip') {
    return (
      <div className="mb-4 fade-up">
        <div className="flex items-baseline justify-between mb-2 px-0.5">
          <p className="text-xs font-semibold tracking-wide text-primary uppercase">Книжка с печати</p>
          <p className="text-[11px] text-muted">
            {stamps.filter((s) => s.visited).length}/{stamps.length}
          </p>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          {stamps.map((p) => (
            <Link
              key={p.id}
              href={`/places/${p.id}`}
              className={`stamp shrink-0 ${p.visited ? 'stamp-on' : ''}`}
              title={p.name}
              aria-label={`${p.visited ? 'Събран печат' : 'Печат'} №${p.stamp}: ${p.name}`}
            >
              {p.stamp}
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <section className="glass rounded-2xl p-4 mb-4" aria-label="Книжка с печати">
      <h2 className="font-semibold mb-1">Книжка с печати</h2>
      <p className="text-xs text-muted mb-3">
        Докосни номер, за да отвориш обекта. Зелените печати са вече събрани.
      </p>
      <div className="grid grid-cols-5 gap-2">
        {stamps.map((p) => (
          <Link
            key={p.id}
            href={`/places/${p.id}`}
            className={`stamp w-full h-12 ${p.visited ? 'stamp-on' : ''}`}
            title={p.name}
            aria-label={`${p.visited ? 'Събран печат' : 'Печат'} №${p.stamp}: ${p.name}`}
          >
            {p.stamp}
          </Link>
        ))}
      </div>
    </section>
  );
}
