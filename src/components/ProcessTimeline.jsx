import { ScanSearch, Droplet, Award } from 'lucide-react';

const STEPS = [
  {
    day: 'Day 1',
    title: 'Inspection & Moisture Mapping',
    description:
      'Our technical team uses non-invasive moisture meters and thermal diagnostics to pinpoint exact seepage pathways, hollow mortar beds, and pipe-joint leaks—without lifting a single tile.',
    icon: ScanSearch,
  },
  {
    day: 'Day 2–3',
    title: 'HTR Application',
    description:
      'Hydro Tech Resin (HTR) is precision-injected and saturated into grout lines, floor traps, and concrete capillaries, bonding structurally inside the slab with zero dust or noise.',
    icon: Droplet,
  },
  {
    day: 'Day 4',
    title: 'Flood Testing & 15Y Warranty Certificate',
    description:
      'We conduct a controlled standing-water flood test to verify zero moisture drop, followed by handover of your official 15-Year Written Warranty Certificate.',
    icon: Award,
  },
];

export default function ProcessTimeline() {
  return (
    <section id="process" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-700 border border-cyan-200">
            4-Day Process
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            From Active Leak to 15-Year Seal in 4 Days.
          </h2>
          <p className="mt-3 text-base text-slate-600">
            A clean, predictable workflow designed for busy Sri Lankan households, apartments, and commercial facilities.
          </p>
        </div>

        <div className="relative mt-12 grid gap-6 lg:grid-cols-3">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.day}
                className="relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-7 transition-all hover:border-cyan-300 hover:bg-white hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center rounded-lg bg-slate-950 px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-cyan-400">
                      {step.day}
                    </span>
                    <span className="font-display text-xs font-bold text-slate-400">
                      0{idx + 1} / 03
                    </span>
                  </div>

                  <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 border border-cyan-200">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

