import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Info,
  Mail,
  Phone,
  User,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { RESTAURANT_CONFIG } from '../../config/restaurant';
import { useOrder } from '../../context/orderContextState';
import {
  ApiValidationError,
  createTableReservation,
} from '../../services/bookingApi';
import type {
  ReservationFormValues,
  ReservationReceipt,
} from '../../types/restaurant';
import { Button } from '../ui/Button';

type FormErrors = Partial<Record<keyof ReservationFormValues, string>>;

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDefaultDateIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function validateReservation(values: ReservationFormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (!values.phone.trim() || digits.length < 7) {
    errors.phone = 'Please enter a valid phone number (at least 7 digits).';
  }

  const today = getTodayIso();
  if (!values.date) {
    errors.date = 'Please choose a reservation date.';
  } else if (values.date < today) {
    errors.date = 'Reservation date cannot be in the past.';
  }

  if (!values.time) {
    errors.time = 'Please select an evening seating time.';
  }

  if (
    Number.isNaN(values.guests) ||
    values.guests < RESTAURANT_CONFIG.reservation.minGuests ||
    values.guests > RESTAURANT_CONFIG.reservation.maxGuests
  ) {
    errors.guests = `Party size must be between ${RESTAURANT_CONFIG.reservation.minGuests} and ${RESTAURANT_CONFIG.reservation.maxGuests} guests.`;
  }

  return errors;
}

interface ReservationFormProps {
  compact?: boolean;
  onSuccess?: (receipt: ReservationReceipt) => void;
}

export function ReservationForm({
  compact = false,
  onSuccess,
}: ReservationFormProps) {
  const { backendOnline, refreshBookings, openDrawer } = useOrder();
  const [values, setValues] = useState<ReservationFormValues>({
    name: '',
    email: '',
    phone: '',
    date: getDefaultDateIso(),
    time: '19:30',
    guests: 2,
    seating: RESTAURANT_CONFIG.reservation.seatingOptions[0],
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ReservationReceipt | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = <K extends keyof ReservationFormValues>(
    field: K,
    value: ReservationFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (submitError) setSubmitError(null);
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validateReservation(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const saved = await createTableReservation({
        ...values,
        name: values.name.trim(),
        email: values.email.trim(),
      });
      const nextReceipt: ReservationReceipt = {
        referenceId: saved.referenceId,
        status: saved.status,
        createdAt: saved.createdAt,
        submittedAt: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        values: {
          ...values,
          name: saved.name,
          email: saved.email,
        },
        source: 'backend',
      };
      setReceipt(nextReceipt);
      onSuccess?.(nextReceipt);
      await refreshBookings();
    } catch (err) {
      if (err instanceof ApiValidationError) {
        if (Object.keys(err.fieldErrors).length > 0) {
          setErrors(err.fieldErrors as FormErrors);
        }
        setSubmitError(err.message);
      } else {
        setSubmitError(
          'Unable to reach the reservation server right now. Please try again or call the restaurant directly.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!receipt) return;
    const summary = [
      `Bella Restaurant Table Reservation`,
      `Reference: ${receipt.referenceId}`,
      `Guest: ${receipt.values.name}`,
      `Date & Time: ${receipt.values.date} at ${receipt.values.time}`,
      `Party Size: ${receipt.values.guests} guests (${receipt.values.seating})`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setReceipt(null);
    setCopied(false);
    setErrors({});
    setSubmitError(null);
    setValues({
      name: '',
      email: '',
      phone: '',
      date: getDefaultDateIso(),
      time: '19:30',
      guests: 2,
      seating: RESTAURANT_CONFIG.reservation.seatingOptions[0],
      notes: '',
    });
  };

  if (receipt) {
    return (
      <div
        className="rounded-2xl border border-[#C9A24D]/45 bg-[#191815] p-6 sm:p-8"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C9A24D]/20 text-[#E7C97E]">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <span className="inline-block rounded-full border border-[#C9A24D]/40 bg-[#C9A24D]/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#E7C97E]">
              Reservation Confirmed
            </span>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#F5EFE6]">
              Thank You, {receipt.values.name}
            </h3>
            <p className="mt-1 text-sm text-[#CFC1AB]">
              Your table reservation has been saved. Please keep your reference ID
              for check-in or changes.
            </p>
          </div>
        </div>

        <dl className="mt-6 grid gap-3 rounded-xl border border-white/10 bg-[#121212] p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-wider text-[#8D8170]">
              Reference ID
            </dt>
            <dd className="mt-0.5 font-mono font-semibold text-[#E7C97E]">
              {receipt.referenceId}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-[#8D8170]">
              Party & Seating
            </dt>
            <dd className="mt-0.5 text-[#F5EFE6]">
              {receipt.values.guests}{' '}
              {receipt.values.guests === 1 ? 'Guest' : 'Guests'} ·{' '}
              {receipt.values.seating}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-[#8D8170]">
              Date & Time
            </dt>
            <dd className="mt-0.5 text-[#F5EFE6]">
              {receipt.values.date} at {receipt.values.time}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-[#8D8170]">
              Contact Details
            </dt>
            <dd className="mt-0.5 truncate text-[#CFC1AB]">
              {receipt.values.email} · {receipt.values.phone}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            variant="gold"
            size="sm"
            onClick={() => openDrawer('bookings')}
          >
            View Saved Bookings
          </Button>
          <Button variant="outline" size="sm" onClick={handleReset}>
            New Reservation
          </Button>
          <Button variant="outline" size="sm" onClick={handleCopySummary}>
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#E7C97E]" />
                Copied Summary
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Summary
              </>
            )}
          </Button>
        </div>
      </div>
    );
  }

  const inputBaseClass =
    'w-full rounded-xl border bg-[#121212] px-4 py-3 text-sm text-[#F5EFE6] placeholder-[#7C7264] transition focus:border-[#C9A24D] focus:outline-none';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="flex items-start gap-2.5 rounded-xl border border-[#C9A24D]/30 bg-[#C9A24D]/10 px-4 py-3 text-xs leading-relaxed text-[#E7DCCB]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24D]" aria-hidden="true" />
        <span>
          <strong className="text-[#E7C97E]">
            {backendOnline
              ? 'Online Reservations Active:'
              : 'Reservation Database Unavailable:'}
          </strong>{' '}
          {backendOnline
            ? 'Your booking is validated and stored securely in our reservation database.'
            : 'Our online booking database is currently offline or unconfigured. Please call us directly if submission fails.'}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label
            htmlFor={compact ? 'modal-res-name' : 'res-name'}
            className="mb-1.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#CFC1AB]"
          >
            <User className="h-3.5 w-3.5 text-[#C9A24D]" aria-hidden="true" />
            Full Name *
          </label>
          <input
            id={compact ? 'modal-res-name' : 'res-name'}
            type="text"
            value={values.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Elena Vance"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'err-res-name' : undefined}
            className={`${inputBaseClass} ${
              errors.name ? 'border-rose-400/80' : 'border-white/15'
            }`}
          />
          {errors.name && (
            <p id="err-res-name" className="mt-1 text-xs text-rose-400">
              {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor={compact ? 'modal-res-email' : 'res-email'}
            className="mb-1.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#CFC1AB]"
          >
            <Mail className="h-3.5 w-3.5 text-[#C9A24D]" aria-hidden="true" />
            Email Address *
          </label>
          <input
            id={compact ? 'modal-res-email' : 'res-email'}
            type="email"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="guest@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'err-res-email' : undefined}
            className={`${inputBaseClass} ${
              errors.email ? 'border-rose-400/80' : 'border-white/15'
            }`}
          />
          {errors.email && (
            <p id="err-res-email" className="mt-1 text-xs text-rose-400">
              {errors.email}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor={compact ? 'modal-res-phone' : 'res-phone'}
            className="mb-1.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#CFC1AB]"
          >
            <Phone className="h-3.5 w-3.5 text-[#C9A24D]" aria-hidden="true" />
            Phone Number *
          </label>
          <input
            id={compact ? 'modal-res-phone' : 'res-phone'}
            type="tel"
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+1 (555) 234-5678"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'err-res-phone' : undefined}
            className={`${inputBaseClass} ${
              errors.phone ? 'border-rose-400/80' : 'border-white/15'
            }`}
          />
          {errors.phone && (
            <p id="err-res-phone" className="mt-1 text-xs text-rose-400">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Guests */}
        <div>
          <label
            htmlFor={compact ? 'modal-res-guests' : 'res-guests'}
            className="mb-1.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#CFC1AB]"
          >
            <Users className="h-3.5 w-3.5 text-[#C9A24D]" aria-hidden="true" />
            Number of Guests *
          </label>
          <input
            id={compact ? 'modal-res-guests' : 'res-guests'}
            type="number"
            min={RESTAURANT_CONFIG.reservation.minGuests}
            max={RESTAURANT_CONFIG.reservation.maxGuests}
            value={values.guests}
            onChange={(e) =>
              handleChange('guests', Number.parseInt(e.target.value || '0', 10))
            }
            aria-invalid={Boolean(errors.guests)}
            aria-describedby={errors.guests ? 'err-res-guests' : undefined}
            className={`${inputBaseClass} ${
              errors.guests ? 'border-rose-400/80' : 'border-white/15'
            }`}
          />
          {errors.guests && (
            <p id="err-res-guests" className="mt-1 text-xs text-rose-400">
              {errors.guests}
            </p>
          )}
        </div>

        {/* Date */}
        <div>
          <label
            htmlFor={compact ? 'modal-res-date' : 'res-date'}
            className="mb-1.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#CFC1AB]"
          >
            <Calendar className="h-3.5 w-3.5 text-[#C9A24D]" aria-hidden="true" />
            Date *
          </label>
          <input
            id={compact ? 'modal-res-date' : 'res-date'}
            type="date"
            min={getTodayIso()}
            value={values.date}
            onChange={(e) => handleChange('date', e.target.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? 'err-res-date' : undefined}
            className={`${inputBaseClass} ${
              errors.date ? 'border-rose-400/80' : 'border-white/15'
            }`}
          />
          {errors.date && (
            <p id="err-res-date" className="mt-1 text-xs text-rose-400">
              {errors.date}
            </p>
          )}
        </div>

        {/* Time */}
        <div>
          <label
            htmlFor={compact ? 'modal-res-time' : 'res-time'}
            className="mb-1.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#CFC1AB]"
          >
            <Clock className="h-3.5 w-3.5 text-[#C9A24D]" aria-hidden="true" />
            Time *
          </label>
          <select
            id={compact ? 'modal-res-time' : 'res-time'}
            value={values.time}
            onChange={(e) => handleChange('time', e.target.value)}
            aria-invalid={Boolean(errors.time)}
            aria-describedby={errors.time ? 'err-res-time' : undefined}
            className={`${inputBaseClass} ${
              errors.time ? 'border-rose-400/80' : 'border-white/15'
            }`}
          >
            {RESTAURANT_CONFIG.reservation.timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.time && (
            <p id="err-res-time" className="mt-1 text-xs text-rose-400">
              {errors.time}
            </p>
          )}
        </div>
      </div>

      {/* Seating Preference */}
      <div>
        <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#CFC1AB]">
          Preferred Seating Area
        </span>
        <div className="flex flex-wrap gap-2">
          {RESTAURANT_CONFIG.reservation.seatingOptions.map((option) => {
            const active = values.seating === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => handleChange('seating', option)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                  active
                    ? 'border-[#C9A24D] bg-[#C9A24D]/20 text-[#E7C97E]'
                    : 'border-white/15 bg-[#121212] text-[#CFC1AB] hover:border-white/30'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {/* Optional Special Requests */}
      {!compact && (
        <div>
          <label
            htmlFor="res-notes"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#CFC1AB]"
          >
            Dietary Notes or Occasion (Optional)
          </label>
          <textarea
            id="res-notes"
            rows={2}
            value={values.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            placeholder="Allergies, anniversary table, or wine pairing notes..."
            className={`${inputBaseClass} border-white/15 resize-none`}
          />
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <Button
        type="submit"
        variant="gold"
        size="lg"
        disabled={submitting}
        className="w-full"
      >
        {submitting ? 'Confirming Reservation...' : 'Confirm Table Reservation'}
      </Button>
    </form>
  );
}
