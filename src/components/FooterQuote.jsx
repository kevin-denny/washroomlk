import { useState } from 'react';
import { Droplets, MapPin, Phone, Mail, CheckCircle2, Send } from 'lucide-react';

const ISSUE_TYPES = [
  'Ceiling Dampness / Seepage Below',
  'Floor Trap or Tile Joint Leak',
  'Wall Moisture / Peeling Paint',
  'Commercial / Hotel Wet-Area Leak',
  'Preventive Waterproofing (New/Existing)',
];

export default function FooterQuote() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    issueType: ISSUE_TYPES[0],
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <footer id="contact" className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#" className="inline-flex items-center gap-2.5 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600">
                <Droplets className="h-5 w-5 text-white" />
              </span>
              <span className="font-display text-xl font-bold tracking-tight">
                Washroom<span className="text-cyan-400">.lk</span>
              </span>
            </a>

            <h2 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-white">
              Stop the Leak Permanently—Without Breaking a Single Tile.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Serving Colombo 01–15, Greater Colombo, Kandy, Galle, Negombo, and commercial projects islandwide across
              Sri Lanka.
            </p>

            <div className="mt-8 space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-cyan-400" />
                <span>Colombo &amp; Islandwide Service Coverage, Sri Lanka</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-cyan-400" />
                <a href="tel:+94770000000" className="hover:text-white">
                  +94 77 000 0000
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
                <a href="mailto:hello@washroom.lk" className="hover:text-white">
                  hello@washroom.lk
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8 shadow-2xl">
              <h3 className="font-display text-xl font-bold text-white">
                Request a Free Inspection &amp; Quote
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Share your location and leak issue—our engineering team responds within 2 hours.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                  <h4 className="mt-3 font-display text-lg font-bold text-white">
                    Inspection Request Received
                  </h4>
                  <p className="mt-1 text-sm text-slate-300">
                    Thank you, <span className="font-semibold text-white">{formData.name}</span>. Our team will contact{' '}
                    <span className="text-cyan-300">{formData.phone}</span> shortly to schedule your site check in{' '}
                    {formData.city || 'your area'}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', phone: '', city: '', issueType: ISSUE_TYPES[0] });
                    }}
                    className="mt-4 text-xs font-semibold text-cyan-400 hover:text-cyan-300 cursor-pointer"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="quote-name" className="block text-xs font-semibold text-slate-300">
                      Full Name *
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      placeholder="e.g. Kasun Perera"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-phone" className="block text-xs font-semibold text-slate-300">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      required
                      placeholder="e.g. 077 123 4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-city" className="block text-xs font-semibold text-slate-300">
                      City / Area (Sri Lanka)
                    </label>
                    <input
                      id="quote-city"
                      type="text"
                      placeholder="e.g. Colombo 05, Nugegoda, Kandy"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-issue" className="block text-xs font-semibold text-slate-300">
                      Issue Type
                    </label>
                    <select
                      id="quote-issue"
                      value={formData.issueType}
                      onChange={(e) => setFormData({ ...formData, issueType: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-cyan-500 focus:outline-none"
                    >
                      {ISSUE_TYPES.map((issue) => (
                        <option key={issue} value={issue}>
                          {issue}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2 mt-2">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:bg-cyan-400 active:scale-[0.99] cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      Book Free Inspection
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-900 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Washroom.lk. All rights reserved. HTR Non-Destructive Waterproofing.</p>
          <p>Non-Toxic · Chartered-Engineer Recommended · 15-Year Warranty</p>
        </div>
      </div>
    </footer>
  );
}

