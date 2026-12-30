import { Check, X } from 'lucide-react';

const ROWS = [
  {
    criterion: 'Cost',
    htr: '50% Lower Cost — No tile, plumbing, or disposal expenses',
    traditional: 'High Cost — Full retiling, hacking, plumbing & labor',
  },
  {
    criterion: 'Time',
    htr: '3–4 Days — Fast turnaround with minimal disruption',
    traditional: '2–4 Weeks — Washroom unusable for weeks',
  },
  {
    criterion: 'Mess & Dust',
    htr: 'Zero Demolition — Clean, quiet, dust-free application',
    traditional: 'Heavy Hacking — Loud jackhammers, rubble & fine dust',
  },
  {
    criterion: 'Durability',
    htr: 'Permanent Molecular Bond — Self-healing inside concrete',
    traditional: 'Surface Membrane — Prone to cracking & joint failure',
  },
  {
    criterion: 'Warranty',
    htr: '15-Year Written Warranty — Chartered-engineer backed',
    traditional: '1–2 Years (or none) — Frequent repeat callbacks',
  },
];

export default function ComparisonTable() {
  return (
    <section id="compare" className="bg-slate-50 py-20 lg:py-28 border-y border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 border border-blue-200">
            Side-by-Side Comparison
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Washroom.lk HTR vs. Traditional Tile Breaking
          </h2>
          <p className="mt-3 text-base text-slate-600">
            See why homeowners, apartments, and hotels across Sri Lanka are replacing messy hacking with HTR.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-900/5">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-950 text-white">
                  <th className="w-1/5 px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Factor
                  </th>
                  <th className="w-2/5 px-6 py-4 text-sm font-bold text-cyan-400">
                    Washroom.lk (HTR Technology)
                  </th>
                  <th className="w-2/5 px-6 py-4 text-sm font-semibold text-slate-300">
                    Traditional Tile Breaking
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {ROWS.map((row) => (
                  <tr key={row.criterion} className="transition-colors hover:bg-slate-50/80">
                    <td className="px-6 py-4 font-display text-sm font-bold text-slate-900">
                      {row.criterion}
                    </td>
                    <td className="bg-cyan-50/40 px-6 py-4 text-sm font-medium text-slate-800">
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500 text-white">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{row.htr}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-500">
                          <X className="h-3.5 w-3.5" />
                        </span>
                        <span>{row.traditional}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

