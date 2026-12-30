import { useState } from 'react';
import { ArrowRight, ShieldCheck, Sparkles, CheckCircle2, Layers } from 'lucide-react';

export default function Hero({ onBookInspection }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative overflow-hidden bg-slate-950 bg-grid-slate text-white">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-cyan-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-600/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8 lg:pt-24 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-cyan-300">
              <ShieldCheck className="h-4 w-4 text-cyan-400" />
              Chartered-Engineer Recommended · Islandwide Sri Lanka
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Fix Leaking Washrooms{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Without Breaking a Single Tile.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Powered by <strong className="text-white font-semibold">HTR (Hydro Tech Resin)</strong> molecular
              bonding, we seal concrete slabs, micro-cracks, and capillary pathways from within—delivering a permanent,
              non-toxic waterproofing fix for Sri Lankan homes &amp; commercial buildings at half the cost of retiling.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookInspection}
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 transition-all hover:bg-cyan-400 active:scale-[0.98] cursor-pointer"
              >
                Book Free Inspection
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#technology"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-500/50 hover:text-white"
              >
                <Sparkles className="h-4 w-4 text-cyan-400" />
                How HTR Works
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                Zero demolition or dust
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                Non-toxic &amp; odor-free
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                15-year written warranty
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 p-2 shadow-2xl shadow-cyan-950/50">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-900">
                {!imgFailed ? (
                  <img
                    src="/images/hero.png"
                    alt="Washroom.lk HTR non-destructive waterproofing treatment"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/60 p-6 text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                      <Layers className="h-8 w-8" />
                    </div>
                    <p className="font-display text-sm font-semibold text-white">
                      HTR Sub-Tile Molecular Seal
                    </p>
                    <p className="mt-1 max-w-xs text-xs text-slate-400">
                      Visual placeholder: <code className="text-cyan-300">/images/hero.png</code>
                    </p>
                  </div>
                )}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-cyan-300">HTR Injection &amp; Capillary Lock</span>
                    <span className="rounded-full bg-slate-900/90 px-2.5 py-0.5 text-slate-200 border border-slate-700">
                      Colombo &amp; Islandwide
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

