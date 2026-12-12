import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Clock, MapPin, Phone, Send } from 'lucide-react';
import {
  SCHOOL_CONTACT_CHANNELS,
  createQueryReference,
  formatQuerySheetRow,
  validateQueryInput,
  type ParentQueryErrors,
  type ParentQueryInput,
} from '../lib/school';
import { useGoogleSheets } from './GoogleSheetsContext';
import { GoogleSheetsSyncBar } from './GoogleSheetsSyncBar';

const QUERY_TOPICS = [
  'Admissions & Seat Availability',
  'Class Fee Structure & Scholarships',
  'School Bus Transport & Timing',
  'Academic Curriculum & Faculty',
  'Campus Tour Appointment',
  'General School Query',
] as const;

export function ContactQuerySection() {
  const { queueSubmissionAndPromptPublish, spreadsheet } = useGoogleSheets();
  const [form, setForm] = useState<ParentQueryInput>({
    senderName: '',
    phone: '',
    email: '',
    topic: QUERY_TOPICS[0],
    message: '',
  });
  const [errors, setErrors] = useState<ParentQueryErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateQueryInput(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const refId = createQueryReference(form.senderName);
    const submittedAt = new Date().toISOString();

    queueSubmissionAndPromptPublish({
      kind: 'query',
      referenceId: refId,
      submittedAt,
      summary: `${form.senderName.trim()} · ${form.topic}`,
      rowValues: formatQuerySheetRow({
        submittedAt,
        referenceId: refId,
        input: form,
      }),
    });

    setErrors({});
    setSubmittedRef(refId);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setErrors({});
    setForm({
      senderName: '',
      phone: '',
      email: '',
      topic: QUERY_TOPICS[0],
      message: '',
    });
  };

  return (
    <section
      id="contact"
      className="relative bg-[#F8FAFC]/65 text-[#0F172A] pt-24 pb-32 px-6 lg:px-12 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ssh-slate-pattern opacity-80"
      />

      <div className="relative z-20 max-w-[1320px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#8B1E2B] mb-4">
            06 · Helpdesk &amp; Parent Queries
          </p>
          <h2
            className="font-display font-bold text-[#0F172A] text-balance"
            style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.6rem)', lineHeight: 1.06 }}
          >
            Contact Samar Study Hall
          </h2>
          <p className="mt-5 text-[18px] sm:text-[19px] font-medium leading-[1.6] text-slate-700">
            Parents, prospective families, and students can call our helpline or publish any
            school-related query below. Every inquiry is logged cleanly for our admissions office.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 5 Cols: Primary Mobile Number + Reception Details */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55 }}
            whileHover={{ y: -5 }}
            className="ssh-glow-dark-card lg:col-span-5 bg-[#8B1E2B]/88 backdrop-blur-sm text-white p-8 sm:p-10 shadow-[0_18px_46px_rgba(139,30,43,0.2)] flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#FBBF24]">
                Parent &amp; Admission Helpline
              </p>
              <h3 className="mt-3 font-display font-bold text-3xl text-white">
                Speak Directly with Our Office
              </h3>
              <p className="mt-3 text-base leading-[1.6] text-slate-100">
                Reach our front desk coordinator for questions about grade eligibility, fee plans,
                campus tours, school transport, or teacher meetings.
              </p>

              {/* Featured Mobile Number Card */}
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                href={SCHOOL_CONTACT_CHANNELS.mobileHref}
                data-testid="school-mobile-link"
                className="ssh-glow-dark-card mt-7 block bg-[#0F172A] border border-[#F59E0B]/50 p-6 hover:border-[#FBBF24]"
              >
                <div className="flex items-center gap-3 text-[#FBBF24]">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-[0.16em]">
                    School Mobile Helpline
                  </span>
                </div>
                <p className="mt-2 font-mono-tabular font-bold text-2xl sm:text-3xl text-white">
                  {SCHOOL_CONTACT_CHANNELS.mobileDisplay}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Campus Office: {SCHOOL_CONTACT_CHANNELS.officePhoneDisplay} · Tap to call directly
                </p>
              </motion.a>
            </div>

            <div className="mt-8 pt-6 border-t border-white/20 space-y-3 text-sm text-slate-100">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SCHOOL_CONTACT_CHANNELS.officeHours}</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SCHOOL_CONTACT_CHANNELS.campusAddress}</span>
              </div>
            </div>
          </motion.div>

          {/* Right 7 Cols: Parent Query Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7 bg-white/88 backdrop-blur-sm border border-slate-200 border-t-4 border-t-[#8B1E2B] p-8 sm:p-10 shadow-[0_18px_46px_rgba(15,23,42,0.07)]"
          >
            {submittedRef ? (
              <div data-testid="query-confirmation" className="h-full flex flex-col justify-center py-6">
                <div className="inline-flex w-12 h-12 items-center justify-center bg-[#8B1E2B] text-[#FBBF24] mb-5">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B1E2B]">
                  Parent Query Recorded
                </p>
                <h3 className="mt-2 font-display font-bold text-3xl text-[#0F172A]">
                  Thank You, {form.senderName}
                </h3>
                <p className="mt-3 text-base leading-[1.6] text-slate-700">
                  Your question regarding <strong>{form.topic}</strong> has been logged for our
                  coordinator.{' '}
                  {spreadsheet
                    ? 'Confirm the prompt to publish this row directly into your connected Google Sheet.'
                    : 'Connect Google Sheets below to publish pending queries into your spreadsheet.'}
                </p>

                <div className="mt-6 bg-slate-50 border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="block text-xs uppercase tracking-[0.14em] text-slate-500">
                      Query Reference Number
                    </span>
                    <span className="font-mono-tabular font-bold text-xl text-[#8B1E2B]">
                      {submittedRef}
                    </span>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0F172A]">
                    Helpline: {SCHOOL_CONTACT_CHANNELS.mobileDisplay}
                  </span>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-3 bg-[#8B1E2B] text-white text-xs font-bold uppercase tracking-[0.1em] hover:bg-[#0F172A] hover:text-[#FBBF24] transition-colors"
                  >
                    Ask Another Question
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8B1E2B]">
                    Submit a Parent or Student Query
                  </p>
                  <h3 className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#0F172A]">
                    Write to Samar Study Hall
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="query-sender-name"
                      className="block text-xs font-bold uppercase tracking-[0.1em] text-slate-700 mb-1.5"
                    >
                      Your Full Name
                    </label>
                    <input
                      id="query-sender-name"
                      type="text"
                      value={form.senderName}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, senderName: e.target.value }));
                        setErrors((p) => ({ ...p, senderName: undefined }));
                      }}
                      placeholder="Rohan Sharma"
                      className="w-full bg-slate-50 border border-slate-300 px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#8B1E2B]"
                    />
                    {errors.senderName && (
                      <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8B1E2B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.senderName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="query-phone"
                      className="block text-xs font-bold uppercase tracking-[0.1em] text-slate-700 mb-1.5"
                    >
                      Mobile / WhatsApp Number
                    </label>
                    <input
                      id="query-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, phone: e.target.value }));
                        setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      placeholder="+91 98765 43210"
                      className="w-full bg-slate-50 border border-slate-300 px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#8B1E2B]"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8B1E2B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="query-email"
                      className="block text-xs font-bold uppercase tracking-[0.1em] text-slate-700 mb-1.5"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="query-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, email: e.target.value }));
                        setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="parent@example.com"
                      className="w-full bg-slate-50 border border-slate-300 px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#8B1E2B]"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8B1E2B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="query-topic"
                      className="block text-xs font-bold uppercase tracking-[0.1em] text-slate-700 mb-1.5"
                    >
                      Query Subject
                    </label>
                    <select
                      id="query-topic"
                      value={form.topic}
                      onChange={(e) => setForm((p) => ({ ...p, topic: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-300 px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#8B1E2B]"
                    >
                      {QUERY_TOPICS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="query-message"
                    className="block text-xs font-bold uppercase tracking-[0.1em] text-slate-700 mb-1.5"
                  >
                    Your Question or Query
                  </label>
                  <textarea
                    id="query-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, message: e.target.value }));
                      setErrors((p) => ({ ...p, message: undefined }));
                    }}
                    placeholder="Ask anything about admission dates, grade class fees, school bus routes, or campus visits..."
                    className="w-full bg-slate-50 border border-slate-300 px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:border-[#8B1E2B] resize-y"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8B1E2B]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Responses typically arrive within 1 school day.
                  </p>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#8B1E2B] text-white font-display font-bold text-xs sm:text-sm tracking-[0.1em] uppercase hover:bg-[#0F172A] hover:text-[#FBBF24] transition-colors"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Publish Parent Query</span>
                  </motion.button>
                </div>
              </form>
            )}
          </motion.div>
        </div>

        {/* Attached Google Sheets Management Bar */}
        <div className="mt-10">
          <GoogleSheetsSyncBar contextLabel="Admissions & Parent Queries" />
        </div>
      </div>

      {/* Smooth Transition into Direct Socials & Channels Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
        style={{
          background:
            'radial-gradient(ellipse 100% 95% at 50% 100%, #0F172A 0%, rgba(15,23,42,0.65) 45%, transparent 100%)',
        }}
      />
    </section>
  );
}
