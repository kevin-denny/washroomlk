import { Shield, Hammer, Clock, Wallet } from 'lucide-react';

const METRICS = [
  {
    value: '15-Year Warranty',
    label: 'Written structural protection',
    icon: Shield,
  },
  {
    value: '0 Tiles Broken',
    label: 'Zero demolition, noise, or dust',
    icon: Hammer,
  },
  {
    value: '3–4 Days',
    label: 'Fast, clean turnaround',
    icon: Clock,
  },
  {
    value: '50% Lower Cost',
    label: 'Half the price of full retiling',
    icon: Wallet,
  },
];

export default function MetricsStrip() {
  return (
    <section className="relative z-10 -mt-8 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 shadow-xl shadow-slate-900/5 sm:grid-cols-2 lg:grid-cols-4">
        {METRICS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.value}
              className="flex items-center gap-4 bg-white p-6 transition-colors hover:bg-slate-50"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 border border-cyan-100">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-slate-900">
                  {item.value}
                </p>
                <p className="text-xs font-medium text-slate-500">{item.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

