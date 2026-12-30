import { X, MessageCircle, Phone, ShieldCheck, ArrowRight } from 'lucide-react';

export default function InspectionModal({ isOpen, onClose, onScrollToForm }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspection-modal-title"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 text-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-400 border border-cyan-500/20">
          <ShieldCheck className="h-3.5 w-3.5" />
          Free Technical Site Inspection
        </div>

        <h3 id="inspection-modal-title" className="mt-4 font-display text-2xl font-bold text-white">
          Book Your Free Washroom Inspection
        </h3>
        <p className="mt-2 text-sm text-slate-300">
          Speak directly with our Colombo &amp; islandwide engineering team for non-invasive moisture mapping and an
          exact quote.
        </p>

        <div className="mt-6 space-y-3">
          <a
            href="https://wa.me/94770000000?text=Hi%20Washroom.lk%2C%20I%20would%20like%20to%20book%20a%20free%20HTR%20washroom%20inspection."
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-between rounded-xl bg-emerald-500 px-4 py-3.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
          >
            <span className="flex items-center gap-2.5">
              <MessageCircle className="h-5 w-5" />
              Chat on WhatsApp (Fastest)
            </span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href="tel:+94770000000"
            className="flex w-full items-center justify-between rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:border-cyan-500/50 hover:bg-slate-800"
          >
            <span className="flex items-center gap-2.5">
              <Phone className="h-5 w-5 text-cyan-400" />
              Call +94 77 000 0000
            </span>
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </a>

          <button
            type="button"
            onClick={() => {
              onClose();
              onScrollToForm();
            }}
            className="w-full rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-3 text-sm font-semibold text-cyan-300 transition-colors hover:bg-cyan-500/20 cursor-pointer"
          >
            Or Request a Callback via Form
          </button>
        </div>
      </div>
    </div>
  );
}

