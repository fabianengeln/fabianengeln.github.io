import { useEffect, useMemo, useState } from 'react';
import type { BrandRecord } from '../data/fashionPdp2026';

interface Props {
  brands: BrandRecord[];
}

const SEGMENT_FILTERS = [
  { key: 'ALL', label: 'All 50' },
  { key: 'Activewear & Outdoor', label: 'Activewear (14)' },
  { key: 'Mid-Market DTC', label: 'Mid-Market DTC (14)' },
  { key: 'Premium & Contemporary', label: 'Premium (12)' },
  { key: 'Global High-Street', label: 'High-Street (10)' },
] as const;

const DIMENSION_LABELS: { key: keyof BrandRecord['dimensions']; label: string }[] = [
  { key: 'priceAtf', label: 'Price Above Fold' },
  { key: 'swatches', label: 'Colour Selector' },
  { key: 'media', label: 'Media Depth' },
  { key: 'material', label: 'Material & Care' },
  { key: 'modelInfo', label: 'Model Stats' },
  { key: 'fitCue', label: 'Fit Cue Placement' },
  { key: 'sizeGuide', label: 'Size Guide' },
  { key: 'oosSize', label: 'Out-of-Stock Size' },
  { key: 'reviews', label: 'Customer Reviews' },
  { key: 'shipping', label: 'Pre-Cart Shipping' },
  { key: 'eta', label: 'Delivery ETA' },
  { key: 'returns', label: 'Returns Policy' },
  { key: 'stickyExp', label: 'Sticky / Express' },
  { key: 'postAtc', label: 'Post-ATC Flow' },
  { key: 'basket', label: 'Basket Builder' },
];

export default function FashionPdpExplorer({ brands }: Props) {
  const [segment, setSegment] = useState<string>('ALL');
  const [query, setQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const wordRe = q ? new RegExp(`\\b${escaped}`, 'i') : null;
    const base = brands.filter((b) => segment === 'ALL' || b.segment === segment);
    if (!q || !wordRe) return base;

    const exactBrand = base.filter((b) => b.brand.toLowerCase() === q);
    if (exactBrand.length > 0) return exactBrand;

    return base.filter(
      (b) =>
        b.brand.toLowerCase().includes(q) ||
        b.segment.toLowerCase().includes(q) ||
        wordRe.test(b.tools) ||
        (q.length >= 3 && (wordRe.test(b.standout) || Object.values(b.dimensions).some((v) => wordRe.test(v))))
    );
  }, [brands, segment, query]);

  const selectedIndex = useMemo(
    () => (selectedId === null ? -1 : filtered.findIndex((b) => b.id === selectedId)),
    [filtered, selectedId]
  );
  const selectedBrand = selectedIndex >= 0 ? filtered[selectedIndex] : null;

  useEffect(() => {
    if (selectedId === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedId(null);
      } else if (e.key === 'ArrowRight' && selectedIndex >= 0 && selectedIndex < filtered.length - 1) {
        setSelectedId(filtered[selectedIndex + 1].id);
      } else if (e.key === 'ArrowLeft' && selectedIndex > 0) {
        setSelectedId(filtered[selectedIndex - 1].id);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedId, selectedIndex, filtered]);

  return (
    <div>
      {/* Controls bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#0B0C0E]/10 bg-white p-3.5 sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Segment filter pills */}
          <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5">
            {SEGMENT_FILTERS.map((f) => {
              const active = segment === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setSegment(f.key)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#065F46] text-white'
                      : 'border border-[#0B0C0E]/12 bg-[#F6F6F5] text-[#23252C] hover:border-[#065F46]/40 hover:text-[#065F46]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* Search + View mode toggle */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-64">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter brand, tool, or pattern…"
                aria-label="Filter brands by name, tool, or pattern"
                className="w-full rounded-xl border border-[#0B0C0E]/12 bg-[#F6F6F5] py-2 pl-3.5 pr-8 text-sm text-[#0B0C0E] placeholder:text-[#7B7E88] focus:border-[#065F46] focus:bg-white focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#7B7E88] hover:text-[#0B0C0E]"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="inline-flex shrink-0 self-start rounded-xl border border-[#0B0C0E]/12 bg-[#F6F6F5] p-1 sm:self-auto">
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === 'cards' ? 'bg-white text-[#0B0C0E] shadow-xs' : 'text-[#52545C] hover:text-[#0B0C0E]'
                }`}
              >
                Screens
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === 'table' ? 'bg-white text-[#0B0C0E] shadow-xs' : 'text-[#52545C] hover:text-[#0B0C0E]'
                }`}
              >
                Matrix
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#0B0C0E]/8 pt-2.5 text-xs text-[#52545C]">
          <span>
            Showing <strong className="font-mono font-semibold text-[#065F46]">{filtered.length}</strong> of{' '}
            <span className="font-mono">50</span> stores
          </span>
          <span>
            {viewMode === 'cards'
              ? 'Tap any store to inspect all 15 dimensions'
              : 'Scroll horizontally to inspect all 15 dimensions'}
          </span>
        </div>
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="mt-5 rounded-2xl border border-[#0B0C0E]/10 bg-white px-6 py-12 text-center">
          <p className="text-sm font-medium text-[#0B0C0E]">No matching stores found for &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            onClick={() => {
              setSegment('ALL');
              setQuery('');
            }}
            className="mt-3 rounded-full bg-[#065F46] px-4 py-1.5 text-xs font-semibold text-white"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* CARDS + MOBILE SCREENS VIEW */}
      {filtered.length > 0 && viewMode === 'cards' && (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filtered.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedId(b.id)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#0B0C0E]/10 bg-white p-2.5 text-left transition-all hover:border-[#065F46]/45 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#065F46]"
            >
              <div className="mb-2 flex items-center justify-between gap-1.5">
                <span className="truncate text-[13px] font-semibold text-[#0B0C0E] group-hover:text-[#065F46]">
                  {b.brand}
                </span>
                <span className="shrink-0 font-mono text-[10px] text-[#7B7E88]">#{String(b.id).padStart(2, '0')}</span>
              </div>

              <div className="relative aspect-[360/610] w-full overflow-hidden rounded-xl border-2 border-[#0D0E12] bg-[#F6F6F5]">
                <img
                  src={b.image}
                  alt={`${b.brand} mobile PDP screenshot`}
                  loading="lazy"
                  width={360}
                  height={779}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-1">
                <span className="rounded-full border border-[#B8D8C9] bg-[#EBF5F0] px-2 py-0.5 font-mono text-[10px] font-medium text-[#064E3B]">
                  {b.shortSegment}
                </span>
                <span className="rounded-full bg-[#F6F6F5] px-2 py-0.5 font-mono text-[10px] text-[#52545C]">
                  {b.dimensions.postAtc}
                </span>
              </div>

              <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#52545C]">
                <span className="truncate">Reviews: {b.dimensions.reviews}</span>
                <span className="shrink-0 font-medium text-[#065F46]">Details →</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* COMPACT MATRIX VIEW */}
      {filtered.length > 0 && viewMode === 'table' && (
        <div className="mt-5 overflow-hidden rounded-2xl border border-[#0B0C0E]/10 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1180px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#0B0C0E]/10 bg-[#F6F6F5] text-[11px] font-semibold text-[#52545C]">
                  <th className="sticky left-0 z-10 bg-[#F6F6F5] px-3 py-2.5">Brand</th>
                  <th className="px-2.5 py-2.5">Tier</th>
                  <th className="px-2.5 py-2.5">Price ATF</th>
                  <th className="px-2.5 py-2.5">Swatches</th>
                  <th className="px-2.5 py-2.5">Media</th>
                  <th className="px-2.5 py-2.5">Material</th>
                  <th className="px-2.5 py-2.5">Size Guide</th>
                  <th className="px-2.5 py-2.5">OOS Size</th>
                  <th className="px-2.5 py-2.5">Reviews</th>
                  <th className="px-2.5 py-2.5">Shipping</th>
                  <th className="px-2.5 py-2.5">ETA</th>
                  <th className="px-2.5 py-2.5">Sticky/Exp</th>
                  <th className="px-2.5 py-2.5">Post-ATC</th>
                  <th className="px-2.5 py-2.5">Tools (UI/DOM)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0B0C0E]/8 text-[#23252C]">
                {filtered.map((b) => (
                  <tr key={b.id} className="hover:bg-[#F6F6F5]/75">
                    <td className="sticky left-0 z-10 whitespace-nowrap bg-white px-3 py-2 font-semibold">
                      <button
                        type="button"
                        onClick={() => setSelectedId(b.id)}
                        className="text-left text-[#065F46] hover:underline"
                      >
                        <span className="mr-1.5 font-mono text-[10px] font-normal text-[#7B7E88]">
                          {String(b.id).padStart(2, '0')}
                        </span>
                        {b.brand}
                      </button>
                    </td>
                    <td className="whitespace-nowrap px-2.5 py-2 text-[#52545C]">{b.shortSegment}</td>
                    <td className="whitespace-nowrap px-2.5 py-2">{b.dimensions.priceAtf}</td>
                    <td className="whitespace-nowrap px-2.5 py-2">{b.dimensions.swatches}</td>
                    <td className="whitespace-nowrap px-2.5 py-2">{b.dimensions.media}</td>
                    <td className="whitespace-nowrap px-2.5 py-2">{b.dimensions.material}</td>
                    <td className="whitespace-nowrap px-2.5 py-2">{b.dimensions.sizeGuide}</td>
                    <td className="whitespace-nowrap px-2.5 py-2">{b.dimensions.oosSize}</td>
                    <td className="whitespace-nowrap px-2.5 py-2">{b.dimensions.reviews}</td>
                    <td className="whitespace-nowrap px-2.5 py-2">{b.dimensions.shipping}</td>
                    <td className="whitespace-nowrap px-2.5 py-2">{b.dimensions.eta}</td>
                    <td className="whitespace-nowrap px-2.5 py-2">{b.dimensions.stickyExp}</td>
                    <td className="whitespace-nowrap px-2.5 py-2">{b.dimensions.postAtc}</td>
                    <td className="max-w-[180px] truncate px-2.5 py-2 font-mono text-[11px] text-[#064E3B]">
                      {b.tools}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* BRAND DETAIL MODAL / MOBILE SHEET */}
      {selectedBrand && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-xs sm:items-center sm:p-5"
          onClick={() => setSelectedId(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="brand-modal-title"
        >
          <div
            className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-[#F6F6F5] text-[#0B0C0E] shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#0B0C0E]/10 bg-white px-5 py-3.5">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-[#7B7E88]">
                    #{String(selectedBrand.id).padStart(2, '0')}
                  </span>
                  <h3 id="brand-modal-title" className="truncate text-lg font-semibold text-[#0B0C0E]">
                    {selectedBrand.brand}
                  </h3>
                  <span className="hidden rounded-full border border-[#B8D8C9] bg-[#EBF5F0] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#064E3B] sm:inline-block">
                    {selectedBrand.segment}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={selectedIndex <= 0}
                  onClick={() => selectedIndex > 0 && setSelectedId(filtered[selectedIndex - 1].id)}
                  aria-label="Previous brand"
                  className="rounded-lg border border-[#0B0C0E]/12 bg-[#F6F6F5] px-2.5 py-1.5 text-xs font-medium text-[#23252C] disabled:opacity-35"
                >
                  ←
                </button>
                <button
                  type="button"
                  disabled={selectedIndex < 0 || selectedIndex >= filtered.length - 1}
                  onClick={() =>
                    selectedIndex >= 0 &&
                    selectedIndex < filtered.length - 1 &&
                    setSelectedId(filtered[selectedIndex + 1].id)
                  }
                  aria-label="Next brand"
                  className="rounded-lg border border-[#0B0C0E]/12 bg-[#F6F6F5] px-2.5 py-1.5 text-xs font-medium text-[#23252C] disabled:opacity-35"
                >
                  →
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Close brand details"
                  className="ml-1 rounded-lg bg-[#0D0E12] px-3 py-1.5 text-xs font-medium text-white"
                >
                  Close
                </button>
              </div>
            </div>

            {/* Modal scrollable content */}
            <div className="overflow-y-auto p-5">
              <div className="grid gap-5 md:grid-cols-[220px_1fr]">
                {/* Left: Phone capture */}
                <div className="mx-auto w-[190px] sm:w-[215px]">
                  <div className="overflow-hidden rounded-[22px] border-[3px] border-[#0D0E12] bg-white shadow-md">
                    <img
                      src={selectedBrand.image}
                      alt={`${selectedBrand.brand} mobile PDP capture`}
                      width={360}
                      height={779}
                      className="block h-auto w-full"
                    />
                  </div>
                  <a
                    href={selectedBrand.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full bg-[#065F46] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#064E3B]"
                  >
                    Open Live PDP <span aria-hidden="true">↗</span>
                  </a>
                </div>

                {/* Right: Standout + 15 dimensions */}
                <div className="space-y-4">
                  <div className="rounded-2xl border-l-4 border-[#065F46] bg-white p-4 shadow-2xs">
                    <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#065F46]">
                      Observed Standout Pattern
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-[#23252C]">{selectedBrand.standout}</p>
                  </div>

                  {selectedBrand.tools !== '-' && (
                    <div className="rounded-xl border border-[#B8D8C9] bg-[#EBF5F0] px-3.5 py-2.5 text-xs text-[#064E3B]">
                      <span className="font-mono font-semibold uppercase tracking-wide">Tools (UI / DOM): </span>
                      <span>{selectedBrand.tools}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {DIMENSION_LABELS.map(({ key, label }) => (
                      <div key={key} className="rounded-xl border border-[#0B0C0E]/8 bg-white px-3 py-2">
                        <div className="text-[10px] font-medium text-[#7B7E88]">{label}</div>
                        <div className="mt-0.5 text-xs font-semibold text-[#0B0C0E]">
                          {selectedBrand.dimensions[key]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
