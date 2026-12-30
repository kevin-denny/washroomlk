import { useState } from 'react';
import { Home, Building2, Hotel, SlidersHorizontal, ArrowLeftRight } from 'lucide-react';

const APPLICATIONS = [
  {
    title: 'Residential Washrooms',
    description:
      'Stop ceiling dampness, peeling paint, and musty odors in two-story homes and luxury residences without disrupting your family or breaking designer tiles.',
    icon: Home,
    tags: ['Colombo & Suburbs', 'Zero Dust'],
  },
  {
    title: 'Apartments & Hotels',
    description:
      'Eliminate inter-floor leaks in high-rise condominiums and boutique hotels with minimal room downtime and zero jackhammer noise complaints.',
    icon: Hotel,
    tags: ['High-Rise Safe', '3–4 Day Turnaround'],
  },
  {
    title: 'Commercial Buildings',
    description:
      'Protect office towers, hospitals, and retail washrooms from rebar corrosion and slab deterioration with chartered-engineer-approved HTR.',
    icon: Building2,
    tags: ['Anti-Corrosive', '15Y Warranty'],
  },
];

export default function Applications() {
  const [sliderPos, setSliderPos] = useState(50);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="bg-slate-950 py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              Built for Sri Lanka
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Proven Across Homes, Condos &amp; Commercial Towers.
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Whether it is a single leaking master bath in Dehiwala or multi-floor wet areas in Colombo 03, HTR adapts
              to every tiled concrete structure.
            </p>

            <div className="mt-8 space-y-4">
              {APPLICATIONS.map((app) => {
                const Icon = app.icon;
                return (
                  <div
                    key={app.title}
                    className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition-colors hover:border-cyan-500/40"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-lg font-bold text-white">{app.title}</h3>
                          {app.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-cyan-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                          {app.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-2xl">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400">
                  <SlidersHorizontal className="h-4 w-4" />
                  Interactive Before / After Preview
                </div>
                <span className="text-xs text-slate-400">Drag slider to compare</span>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950 select-none">
                {!imgFailed ? (
                  <>
                    <img
                      src="/images/washroom-before-after.png"
                      alt="Washroom after HTR waterproofing treatment"
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                    <div
                      className="absolute inset-y-0 left-0 overflow-hidden"
                      style={{ width: `${sliderPos}%` }}
                    >
                      <img
                        src="/images/washroom-before-after.png"
                        alt="Washroom before HTR treatment showing dampness"
                        className="h-full w-full max-w-none object-cover brightness-75 saturate-50 contrast-125"
                        style={{ width: '100%' }}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-cyan-950/80 via-slate-900 to-slate-950 p-6 text-center">
                      <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-semibold text-cyan-300 border border-cyan-500/30">
                        AFTER HTR
                      </span>
                      <p className="mt-3 font-display text-lg font-bold text-white">
                        Dry Slab · Intact Tiles · 15Y Protected
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Placeholder: <code className="text-cyan-300">/images/washroom-before-after.png</code>
                      </p>
                    </div>

                    <div
                      className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-cyan-400 bg-gradient-to-br from-rose-950/80 via-slate-900 to-slate-950"
                      style={{ width: `${sliderPos}%` }}
                    >
                      <div className="flex h-full w-full min-w-[320px] flex-col items-center justify-center p-6 text-center">
                        <span className="rounded-full bg-rose-500/20 px-3 py-1 text-xs font-semibold text-rose-300 border border-rose-500/30">
                          BEFORE HTR
                        </span>
                        <p className="mt-3 font-display text-lg font-bold text-white">
                          Ceiling Dampness &amp; Capillary Seepage
                        </p>
                      </div>
                    </div>
                  </>
                )}

                <div
                  className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -left-4 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border-2 border-cyan-400 bg-slate-950 text-cyan-400 shadow-lg">
                    <ArrowLeftRight className="h-4 w-4" />
                  </div>
                </div>

                <input
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label="Before and after HTR waterproofing slider"
                  className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                <span>Before: Active Leak &amp; Efflorescence</span>
                <span>After: Sealed &amp; Flood-Tested</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

