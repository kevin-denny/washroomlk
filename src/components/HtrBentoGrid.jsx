import { useState } from 'react';
import { Microscope, Link2, Sparkles, ShieldAlert, CheckCircle2, Layers } from 'lucide-react';

const BENTO_FEATURES = [
  {
    title: 'Deep Penetration',
    description:
      'Low-viscosity HTR travels deep into the concrete slab, sealing hairline micro-cracks and capillary pathways that surface coatings never reach.',
    icon: Microscope,
    badge: 'Sub-Surface',
  },
  {
    title: 'Structural Bonding',
    description:
      'Reacts chemically with concrete minerals to form a permanent, monolithic molecular bond inside the mortar bed and RCC slab.',
    icon: Link2,
    badge: 'Molecular Lock',
  },
  {
    title: 'Self-Healing Barrier',
    description:
      'Remains dormant inside concrete pores and reactivates on contact with moisture to seal future thermal or settlement micro-fissures.',
    icon: Sparkles,
    badge: 'Active Defense',
  },
  {
    title: 'Anti-Corrosive',
    description:
      'Blocks chloride and moisture ingress around embedded steel reinforcement, preventing rebar rust, concrete spalling, and ceiling stains.',
    icon: ShieldAlert,
    badge: 'Rebar Guard',
  },
];

export default function HtrBentoGrid() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="technology" className="bg-white bg-grid-light py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-700 border border-cyan-200">
            HTR Technology
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Waterproofing Engineered Inside the Concrete, Not Just On Top.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Surface paints and silicone grouts peel within months. Hydro Tech Resin (HTR) cures from within the slab
            matrix—non-toxic, odorless, and chartered-engineer recommended.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {BENTO_FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-cyan-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-cyan-400 transition-colors group-hover:bg-cyan-500 group-hover:text-slate-950">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                        {feature.badge}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-950 p-6 text-white shadow-xl lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  Cross-Section Schematic
                </span>
                <span className="rounded-full border border-slate-800 bg-slate-900 px-2.5 py-0.5 text-[11px] text-slate-300">
                  Zero Tile Damage
                </span>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-white">
                How HTR Seals Beneath Existing Tiles
              </h3>
            </div>

            <div className="my-5 overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
              <div className="aspect-[16/10] w-full">
                {!imgFailed ? (
                  <img
                    src="/images/htr-diagram.png"
                    alt="HTR cross-section diagram showing concrete penetration beneath intact tiles"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-center">
                    <Layers className="mb-3 h-10 w-10 text-cyan-400" />
                    <p className="text-sm font-semibold text-white">
                      HTR Slab Penetration Diagram
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Placeholder: <code className="text-cyan-300">/images/htr-diagram.png</code>
                    </p>
                  </div>
                )}
              </div>
            </div>

            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
                Non-toxic &amp; safe for occupied Sri Lankan homes
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
                Chartered-engineer tested &amp; recommended formulation
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

