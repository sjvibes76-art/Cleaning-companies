import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, Sparkles, X } from 'lucide-react';
import { validateEmail } from '../utils/validation';

interface DiscountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyPromo: (code: string) => void;
}

export const DiscountModal: React.FC<DiscountModalProps> = ({
  isOpen,
  onClose,
  onApplyPromo,
}) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') {
    return null;
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError('Please enter a valid email address (for example, name@domain.com).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="discount-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close 10% off offer dialog"
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full text-[#64748B] transition-colors hover:bg-[#F0F9FF] hover:text-[#1E293B] focus-visible:outline-2 focus-visible:outline-[#0077B6]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {!submitted ? (
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#CAF0F8] px-3.5 py-1 text-xs font-semibold text-[#005F92]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>New Client Welcome Offer</span>
            </div>
            <h2
              id="discount-modal-title"
              className="font-display text-2xl font-bold text-[#0077B6] text-balance"
            >
              Get 10% off your first clean
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
              Enter your email below to unlock an instant 10% welcome discount on your first Standard, Deep, or Move-Out cleaning.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3">
              <div>
                <label htmlFor="welcome-discount-email" className="block text-sm font-medium text-[#1E293B]">
                  Email address
                </label>
                <input
                  id="welcome-discount-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#CAF0F8]"
                />
                {error && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#FFB703] px-6 py-3 text-sm font-bold text-[#1E293B] transition-colors hover:bg-[#E5A300] focus-visible:outline-2 focus-visible:outline-[#0077B6]"
              >
                Unlock 10% Off Code
              </button>
              <p className="text-center text-xs text-[#64748B]">
                No spam, ever. Instant code revealed right here.
              </p>
            </form>
          </div>
        ) : (
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#D8F3DC] text-[#1E293B]">
              <CheckCircle2 className="h-6 w-6 text-[#0077B6]" aria-hidden="true" />
            </div>
            <h2
              id="discount-modal-title"
              className="font-display text-2xl font-bold text-[#0077B6]"
            >
              Your 10% discount is ready!
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Welcome! Your discount for <span className="font-medium text-[#1E293B]">{email.trim()}</span> is unlocked. Use the code below during your instant quote:
            </p>
            <div className="mt-4 rounded-xl border border-dashed border-[#0077B6]/50 bg-[#F0F9FF] px-4 py-3">
              <span className="block text-xs font-medium text-[#64748B]">Promo Code</span>
              <span className="mt-0.5 block font-display text-2xl font-extrabold tracking-wider text-[#0077B6]">
                CLEAN10
              </span>
            </div>
            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onApplyPromo('CLEAN10');
                  onClose();
                }}
                className="w-full rounded-full bg-[#FFB703] px-6 py-3 text-sm font-bold text-[#1E293B] transition-colors hover:bg-[#E5A300]"
              >
                Apply CLEAN10 &amp; Get My Price
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-full px-6 py-2.5 text-sm font-medium text-[#64748B] hover:bg-slate-100 hover:text-[#1E293B]"
              >
                Continue browsing
              </button>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};
