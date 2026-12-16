import { useState, useEffect, FormEvent } from 'react';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import { PARIKH_CONTACT, buildWhatsAppUrl } from '../data/instituteData';

export interface AdmissionFormProps {
  mode: 'demo' | 'admission';
  initialStream?: 'science' | 'foundation' | '';
  onSuccess?: () => void;
  compact?: boolean;
}

interface FormErrors {
  studentName?: string;
  guardianName?: string;
  mobile?: string;
  standard?: string;
  stream?: string;
  medium?: string;
  email?: string;
}

const STREAM_OPTIONS = [
  '11th–12th Science (NEET • JEE • GUJCET • Board)',
  '6th–10th Foundation (Maths & Science)',
];

const STANDARD_OPTIONS = [
  'Std. 6th',
  'Std. 7th',
  'Std. 8th',
  'Std. 9th',
  'Std. 10th',
  'Std. 11th Science',
  'Std. 12th Science',
];

export function AdmissionForm({
  mode,
  initialStream = '',
  onSuccess,
  compact = false,
}: AdmissionFormProps) {
  const [studentName, setStudentName] = useState('');
  const [guardianName, setGuardianName] = useState('');
  const [mobile, setMobile] = useState('');
  const [standard, setStandard] = useState('');
  const [stream, setStream] = useState('');
  const [medium, setMedium] = useState('');
  const [email, setEmail] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (initialStream === 'science') {
      setStream(STREAM_OPTIONS[0]);
      if (!standard || (!standard.includes('11th') && !standard.includes('12th'))) {
        setStandard('Std. 11th Science');
      }
    } else if (initialStream === 'foundation') {
      setStream(STREAM_OPTIONS[1]);
      if (!standard || standard.includes('11th') || standard.includes('12th')) {
        setStandard('Std. 10th');
      }
    }
  }, [initialStream]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const cleanPhone = mobile.replace(/\D/g, '');

    if (studentName.trim().length < 2) {
      nextErrors.studentName = 'Please enter the student’s full name.';
    }
    if (guardianName.trim().length < 2) {
      nextErrors.guardianName = 'Please enter Father’s / Guardian’s name.';
    }
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!standard) {
      nextErrors.standard = 'Please select the student’s standard.';
    }
    if (!stream) {
      nextErrors.stream = 'Please select a stream / program.';
    }
    if (!medium) {
      nextErrors.medium = 'Please select English or Gujarati Medium.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave it blank.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    const cleanPhone = mobile.replace(/\D/g, '');
    const headerLine =
      mode === 'demo'
        ? 'Hello Parikh Sir, I would like to book 2 Free Demo Classes at Royal Institute!'
        : 'Hello Parikh Sir, I am submitting an Admission Enquiry for Royal Institute!';

    const lines = [
      headerLine,
      '',
      `Student Name: ${studentName.trim()}`,
      `Father / Guardian Name: ${guardianName.trim()}`,
      `Mobile Number: ${cleanPhone}`,
      `Standard: ${standard}`,
      `Stream / Program: ${stream}`,
      `Medium: ${medium}`,
    ];
    if (email.trim()) {
      lines.push(`Email: ${email.trim()}`);
    }

    const waUrl = buildWhatsAppUrl(PARIKH_CONTACT.whatsappRaw, lines.join('\n'));

    setTimeout(() => {
      setSubmitting(false);
      setSubmittedUrl(waUrl);
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      onSuccess?.();
    }, 350);
  };

  if (submittedUrl) {
    return (
      <div className="rounded-2xl bg-[#15803D]/12 border border-[#15803D]/35 p-6 text-center space-y-4">
        <div className="mx-auto h-12 w-12 rounded-full bg-[#15803D] text-white flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div>
          <h4 className="font-serif-display text-xl font-semibold text-[#101B35] dark:text-white">
            Enquiry Ready for Parikh Sir
          </h4>
          <p className="text-sm text-[#202633]/80 dark:text-white/80 mt-1">
            Your formatted {mode === 'demo' ? '2 Free Demo Classes' : 'Admission'} request has been
            prepared for WhatsApp ({PARIKH_CONTACT.phoneDisplay}).
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] text-white px-5 py-3 text-sm font-semibold hover:bg-[#166534] transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>Open WhatsApp Chat</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedUrl(null);
              setStudentName('');
              setGuardianName('');
              setMobile('');
              setEmail('');
            }}
            className="rounded-xl border border-[#101B35]/20 dark:border-white/20 px-4 py-3 text-sm font-semibold text-[#101B35] dark:text-white hover:bg-[#101B35]/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  const labelClass =
    'block text-xs font-semibold text-[#101B35] dark:text-[#FAF9F6]/90 mb-1.5';
  const inputBase =
    'w-full rounded-xl border bg-[#FAF9F6] dark:bg-[#091124] px-4 py-3 text-sm text-[#101B35] dark:text-white placeholder:text-[#202633]/45 dark:placeholder:text-white/40 focus:bg-white dark:focus:bg-[#0D1730] focus:outline-none focus:ring-2 focus:ring-[#D6B46A]/45 transition-all';

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-3.5' : 'space-y-4'}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor={`student-${compact ? 'm' : 's'}`} className={labelClass}>
            Student Name *
          </label>
          <input
            id={`student-${compact ? 'm' : 's'}`}
            type="text"
            value={studentName}
            onChange={(e) => {
              setStudentName(e.target.value);
              if (errors.studentName) setErrors((prev) => ({ ...prev, studentName: undefined }));
            }}
            placeholder="e.g., Aarav Patel"
            className={`${inputBase} ${
              errors.studentName
                ? 'border-red-500'
                : 'border-[#101B35]/15 dark:border-white/15 focus:border-[#244B91] dark:focus:border-[#D6B46A]'
            }`}
          />
          {errors.studentName && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.studentName}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`guardian-${compact ? 'm' : 's'}`} className={labelClass}>
            Father’s / Guardian’s Name *
          </label>
          <input
            id={`guardian-${compact ? 'm' : 's'}`}
            type="text"
            value={guardianName}
            onChange={(e) => {
              setGuardianName(e.target.value);
              if (errors.guardianName) setErrors((prev) => ({ ...prev, guardianName: undefined }));
            }}
            placeholder="e.g., Rameshbhai Patel"
            className={`${inputBase} ${
              errors.guardianName
                ? 'border-red-500'
                : 'border-[#101B35]/15 dark:border-white/15 focus:border-[#244B91] dark:focus:border-[#D6B46A]'
            }`}
          />
          {errors.guardianName && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.guardianName}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor={`mobile-${compact ? 'm' : 's'}`} className={labelClass}>
            WhatsApp Mobile Number *
          </label>
          <input
            id={`mobile-${compact ? 'm' : 's'}`}
            type="tel"
            inputMode="numeric"
            maxLength={10}
            value={mobile}
            onChange={(e) => {
              setMobile(e.target.value.replace(/\D/g, '').slice(0, 10));
              if (errors.mobile) setErrors((prev) => ({ ...prev, mobile: undefined }));
            }}
            placeholder="10-digit mobile number"
            className={`${inputBase} ${
              errors.mobile
                ? 'border-red-500'
                : 'border-[#101B35]/15 dark:border-white/15 focus:border-[#244B91] dark:focus:border-[#D6B46A]'
            }`}
          />
          {errors.mobile && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.mobile}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`standard-${compact ? 'm' : 's'}`} className={labelClass}>
            Standard *
          </label>
          <select
            id={`standard-${compact ? 'm' : 's'}`}
            value={standard}
            onChange={(e) => {
              const val = e.target.value;
              setStandard(val);
              if (val.includes('11th') || val.includes('12th')) {
                setStream(STREAM_OPTIONS[0]);
              } else if (val) {
                setStream(STREAM_OPTIONS[1]);
              }
              if (errors.standard) {
                setErrors((prev) => ({ ...prev, standard: undefined, stream: undefined }));
              }
            }}
            className={`${inputBase} ${
              errors.standard
                ? 'border-red-500'
                : 'border-[#101B35]/15 dark:border-white/15 focus:border-[#244B91] dark:focus:border-[#D6B46A]'
            }`}
          >
            <option value="">Select Standard</option>
            {STANDARD_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.standard && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.standard}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor={`stream-${compact ? 'm' : 's'}`} className={labelClass}>
            Stream / Program *
          </label>
          <select
            id={`stream-${compact ? 'm' : 's'}`}
            value={stream}
            onChange={(e) => {
              setStream(e.target.value);
              if (errors.stream) setErrors((prev) => ({ ...prev, stream: undefined }));
            }}
            className={`${inputBase} ${
              errors.stream
                ? 'border-red-500'
                : 'border-[#101B35]/15 dark:border-white/15 focus:border-[#244B91] dark:focus:border-[#D6B46A]'
            }`}
          >
            <option value="">Select Program / Stream</option>
            {STREAM_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.stream && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.stream}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`medium-${compact ? 'm' : 's'}`} className={labelClass}>
            School Medium *
          </label>
          <select
            id={`medium-${compact ? 'm' : 's'}`}
            value={medium}
            onChange={(e) => {
              setMedium(e.target.value);
              if (errors.medium) setErrors((prev) => ({ ...prev, medium: undefined }));
            }}
            className={`${inputBase} ${
              errors.medium
                ? 'border-red-500'
                : 'border-[#101B35]/15 dark:border-white/15 focus:border-[#244B91] dark:focus:border-[#D6B46A]'
            }`}
          >
            <option value="">Select Medium</option>
            <option value="English Medium">English Medium</option>
            <option value="Gujarati Medium">Gujarati Medium</option>
          </select>
          {errors.medium && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.medium}</span>
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`email-${compact ? 'm' : 's'}`} className={labelClass}>
          Email Address (Optional)
        </label>
        <input
          id={`email-${compact ? 'm' : 's'}`}
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          placeholder="parent@example.com"
          className={`${inputBase} ${
            errors.email
              ? 'border-red-500'
              : 'border-[#101B35]/15 dark:border-white/15 focus:border-[#244B91] dark:focus:border-[#D6B46A]'
          }`}
        />
        {errors.email && (
          <p className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{errors.email}</span>
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#101B35] to-[#244B91] dark:from-[#D6B46A] dark:to-[#C29B48] text-white dark:text-[#101B35] px-6 py-4 text-sm sm:text-base font-bold shadow-lg hover:brightness-110 disabled:opacity-70 transition-all cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Preparing WhatsApp Enquiry...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4 text-[#D6B46A] dark:text-[#101B35]" />
            <span>
              {mode === 'demo'
                ? 'Book 2 Free Demo Classes on WhatsApp'
                : 'Submit Admission Enquiry on WhatsApp'}
            </span>
          </>
        )}
      </button>
    </form>
  );
}
