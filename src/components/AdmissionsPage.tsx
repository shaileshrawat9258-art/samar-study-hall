import React, { useState } from 'react';
import { AlertCircle, ArrowLeft, CheckCircle2, FileText, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ADMISSION_TIMELINE_STEPS,
  BOARDING_ANNUAL_FEE,
  CLASS_FEE_STRUCTURES,
  GENERAL_ADMISSION_DOCUMENTS,
  OFFICIAL_ADMISSION_TERMS,
  TRANSPORT_ANNUAL_FEE,
  calculateClassFeeTotal,
  createAdmissionReference,
  formatAdmissionSheetRow,
  validateAdmissionInput,
  type AdmissionErrors,
  type AdmissionInput,
  type ClassFeeStructure,
} from '../lib/school';
import { SunburstCrest } from './DecoPatterns';
import { useGoogleSheets } from './GoogleSheetsContext';
import { GoogleSheetsSyncBar } from './GoogleSheetsSyncBar';

function formatCurrency(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

export function AdmissionsPage({ onBackToSchool }: { onBackToSchool: () => void }) {
  const { queueSubmissionAndPromptPublish, spreadsheet } = useGoogleSheets();
  const [selectedClassId, setSelectedClassId] =
    useState<ClassFeeStructure['id']>('g-9-10');
  const [includeTransport, setIncludeTransport] = useState(false);
  const [includeBoarding, setIncludeBoarding] = useState(false);

  const [form, setForm] = useState<AdmissionInput>({
    applicantType: 'Parent',
    studentName: '',
    guardianName: '',
    email: '',
    phone: '',
    gradeClassId: 'g-9-10',
    enrollmentMode: 'Day Scholar',
    statement: '',
  });
  const [errors, setErrors] = useState<AdmissionErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const selectedFee =
    CLASS_FEE_STRUCTURES.find((item) => item.id === selectedClassId) ??
    CLASS_FEE_STRUCTURES[3];

  const effectiveBoarding = selectedFee.boardingEligible && includeBoarding;
  const feeTotals = calculateClassFeeTotal(selectedFee, {
    boarding: effectiveBoarding,
    transport: includeTransport,
  });

  const handleSelectClass = (classId: ClassFeeStructure['id']) => {
    setSelectedClassId(classId);
    const matched = CLASS_FEE_STRUCTURES.find((c) => c.id === classId);
    if (matched && !matched.boardingEligible) {
      setIncludeBoarding(false);
    }
    setForm((prev) => ({
      ...prev,
      gradeClassId: classId,
      enrollmentMode:
        matched && !matched.boardingEligible ? 'Day Scholar' : prev.enrollmentMode,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateAdmissionInput(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const refId = createAdmissionReference(form.studentName, form.gradeClassId);
    const matchedClass =
      CLASS_FEE_STRUCTURES.find((c) => c.id === form.gradeClassId) ?? selectedFee;
    const quotedTotals = calculateClassFeeTotal(matchedClass, {
      boarding: form.enrollmentMode === 'Boarding',
      transport: includeTransport,
    });
    const submittedAt = new Date().toISOString();

    queueSubmissionAndPromptPublish({
      kind: 'admission',
      referenceId: refId,
      submittedAt,
      summary: `${form.studentName.trim()} (${matchedClass.gradeLabel}, ${form.enrollmentMode})`,
      rowValues: formatAdmissionSheetRow({
        submittedAt,
        referenceId: refId,
        input: form,
        gradeLabel: matchedClass.gradeLabel,
        annualFeeQuote: quotedTotals.grandAnnualTotal,
      }),
    });

    setErrors({});
    setSubmittedRef(refId);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setForm({
      applicantType: 'Parent',
      studentName: '',
      guardianName: '',
      email: '',
      phone: '',
      gradeClassId: selectedClassId,
      enrollmentMode: 'Day Scholar',
      statement: '',
    });
    setErrors({});
  };

  return (
    <div data-testid="admissions-page" className="relative bg-[#F8FAFC]/65 text-[#0F172A]">
      {/* Architectural Top Banner */}
      <section className="relative bg-[#0F172A] text-white pt-14 pb-28 px-6 overflow-hidden">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] max-w-none opacity-45">
          <SunburstCrest strokeColor="#F59E0B" className="w-full h-auto" />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
          style={{
            background:
              'radial-gradient(ellipse 100% 95% at 50% 100%, #F8FAFC 0%, rgba(248,250,252,0.75) 28%, rgba(139,30,43,0.35) 68%, transparent 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-[#F8FAFC]"
        />

        <div className="relative z-20 max-w-[1320px] mx-auto [text-shadow:0_2px_14px_rgba(15,23,42,0.85)]">
          <button
            type="button"
            onClick={onBackToSchool}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.12em] uppercase text-[#FBBF24] hover:text-white transition-colors mb-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Samar Study Hall</span>
          </button>

          <p className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#FBBF24]">
            2026–2027 Academic Enrollment
          </p>
          <h1
            className="mt-3 font-display font-bold text-white text-balance"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.25rem)', lineHeight: 1.04 }}
          >
            Admissions &amp; Class Fee Schedule
          </h1>
          <p className="mt-5 max-w-3xl text-lg sm:text-[20px] font-medium leading-[1.6] text-slate-200">
            Select a grade division below to inspect its exact tuition and fee structure, required
            admission documents, assessment format, and submit an application as a parent or student.
          </p>
        </div>
      </section>

      {/* Section 1: Interactive Class Fee Structure */}
      <section id="fee-structure" className="relative py-14 lg:py-20 px-6">
        <div className="relative z-20 max-w-[1320px] mx-auto">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#8B1E2B]">
              01 · Tuition &amp; Class Fee Breakdown
            </p>
            <h2
              className="mt-2 font-display font-bold text-[#0F172A]"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)', lineHeight: 1.08 }}
            >
              Fee Structure by Grade Class
            </h2>
            <p className="mt-3 text-[18px] font-medium text-slate-700">
              Choose a particular class to see its full annual schedule, optional boarding or bus
              transport fees, and specific academic prerequisites.
            </p>
          </div>

          {/* Class Selector Tabs */}
          <div
            role="tablist"
            aria-label="Select school grade class"
            className="mt-8 flex flex-wrap gap-3"
          >
            {CLASS_FEE_STRUCTURES.map((cls) => {
              const active = cls.id === selectedClassId;
              return (
                <button
                  key={cls.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectClass(cls.id)}
                  className={`relative min-h-[48px] px-5 py-3 text-xs sm:text-sm font-bold tracking-[0.08em] uppercase border transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
                    active
                      ? 'text-white border-[#8B1E2B] shadow-[0_8px_22px_rgba(139,30,43,0.22)]'
                      : 'bg-white text-[#0F172A] border-slate-200 hover:border-[#8B1E2B]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="fee-grade-tab-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-[#8B1E2B]"
                    />
                  )}
                  <span className="relative z-10">{cls.gradeLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Class Fee Panel & Calculator */}
          <div
            data-testid="selected-class-fee-panel"
            className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
          >
            {/* Left 7 Cols: Fee Table + Optional Services */}
            <div className="ssh-glow-card lg:col-span-7 bg-white/88 backdrop-blur-sm border border-slate-200 border-t-4 border-t-[#8B1E2B] p-7 sm:p-10 shadow-[0_14px_40px_rgba(15,23,42,0.07)] flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-slate-200">
                  <div>
                    <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#8B1E2B]">
                      {selectedFee.division}
                    </span>
                    <h3 className="mt-1 font-display font-bold text-3xl text-[#0F172A]">
                      {selectedFee.gradeLabel}
                    </h3>
                  </div>
                  <div className="text-left sm:text-right text-xs font-medium text-slate-600 space-y-1">
                    <p>Age Bracket: {selectedFee.ageRange}</p>
                    <p>
                      Class Ratio: <span className="font-mono-tabular">{selectedFee.classRatio}</span> ·
                      Intake: <span className="font-mono-tabular">{selectedFee.intakeSeats} seats</span>
                    </p>
                  </div>
                </div>

                {/* Itemized Fee Table */}
                <table className="mt-6 w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs uppercase tracking-[0.1em] text-[#8B1E2B]">
                      <th className="py-3 font-bold">Fee Component</th>
                      <th className="py-3 font-bold">Frequency</th>
                      <th className="py-3 font-bold text-right">Amount (USD)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-[15px] sm:text-base">
                    <tr>
                      <td className="py-3.5 font-medium">Admission Registration &amp; Assessment</td>
                      <td className="py-3.5 text-slate-600">One-Time (Year 1)</td>
                      <td className="py-3.5 text-right font-mono-tabular font-semibold">
                        {formatCurrency(selectedFee.registrationFee)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3.5 font-medium">Annual Academic Tuition</td>
                      <td className="py-3.5 text-slate-600">Annual</td>
                      <td className="py-3.5 text-right font-mono-tabular font-semibold">
                        {formatCurrency(selectedFee.annualTuition)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3.5 font-medium">Science Labs, Library &amp; Computing</td>
                      <td className="py-3.5 text-slate-600">Annual</td>
                      <td className="py-3.5 text-right font-mono-tabular font-semibold">
                        {formatCurrency(selectedFee.labLibraryFee)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3.5 font-medium">Activities, Studio Kits &amp; Daily Lunch</td>
                      <td className="py-3.5 text-slate-600">Annual</td>
                      <td className="py-3.5 text-right font-mono-tabular font-semibold">
                        {formatCurrency(selectedFee.activitiesMealsFee)}
                      </td>
                    </tr>
                    {includeTransport && (
                      <tr className="bg-amber-50/70">
                        <td className="py-3.5 font-medium text-[#8B1E2B]">
                          Campus Shuttle Bus Service
                        </td>
                        <td className="py-3.5 text-slate-700">Optional Annual</td>
                        <td className="py-3.5 text-right font-mono-tabular font-semibold text-[#8B1E2B]">
                          +{formatCurrency(TRANSPORT_ANNUAL_FEE)}
                        </td>
                      </tr>
                    )}
                    {effectiveBoarding && (
                      <tr className="bg-amber-50/70">
                        <td className="py-3.5 font-medium text-[#8B1E2B]">
                          Residential Boarding Hall &amp; Evening Care
                        </td>
                        <td className="py-3.5 text-slate-700">Optional Annual</td>
                        <td className="py-3.5 text-right font-mono-tabular font-semibold text-[#8B1E2B]">
                          +{formatCurrency(BOARDING_ANNUAL_FEE)}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>

                {/* Optional Add-Ons Toggles */}
                <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap gap-5">
                  <label className="inline-flex items-center gap-2.5 text-sm font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeTransport}
                      onChange={(e) => setIncludeTransport(e.target.checked)}
                      className="w-4 h-4 accent-[#8B1E2B]"
                    />
                    <span>Include School Bus Transport (+{formatCurrency(TRANSPORT_ANNUAL_FEE)}/yr)</span>
                  </label>

                  <label
                    className={`inline-flex items-center gap-2.5 text-sm font-medium ${
                      selectedFee.boardingEligible
                        ? 'cursor-pointer'
                        : 'opacity-55 cursor-not-allowed'
                    }`}
                  >
                    <input
                      type="checkbox"
                      disabled={!selectedFee.boardingEligible}
                      checked={effectiveBoarding}
                      onChange={(e) => setIncludeBoarding(e.target.checked)}
                      className="w-4 h-4 accent-[#8B1E2B]"
                    />
                    <span>
                      {selectedFee.boardingEligible
                        ? `Include Residential Boarding (+${formatCurrency(BOARDING_ANNUAL_FEE)}/yr)`
                        : 'Residential Boarding (Grades 9–12 only)'}
                    </span>
                  </label>
                </div>
              </div>

              {/* Fee Totals Summary Bar */}
              <div className="mt-7 bg-[#8B1E2B] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#FBBF24]">
                    Total First-Year Fee ({selectedFee.gradeLabel})
                  </p>
                  <p
                    data-testid="calculated-annual-total"
                    className="mt-1 font-mono-tabular font-bold text-3xl text-white"
                  >
                    {formatCurrency(feeTotals.grandAnnualTotal)}
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#FBBF24]">
                    Quarterly Payment Plan (4 Terms)
                  </p>
                  <p className="mt-1 font-mono-tabular font-semibold text-xl text-white">
                    {formatCurrency(feeTotals.quarterlyInstallment)} / quarter
                  </p>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Specific Requirements for This Particular Class */}
            <div className="ssh-glow-dark-card lg:col-span-5 bg-[#0F172A]/88 backdrop-blur-sm text-white p-7 sm:p-10 shadow-[0_14px_40px_rgba(15,23,42,0.2)] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 text-[#FBBF24]">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  <span className="text-xs font-bold tracking-[0.16em] uppercase">
                    Class Admission Criteria
                  </span>
                </div>
                <h3 className="mt-3 font-display font-bold text-2xl sm:text-3xl text-white">
                  Entry Details for {selectedFee.gradeLabel}
                </h3>
                <p className="mt-3 text-sm font-semibold text-[#FBBF24]">
                  Assessment Format: {selectedFee.assessmentRequired}
                </p>

                <ul className="mt-6 space-y-4">
                  {selectedFee.keyRequirements.map((req) => (
                    <li key={req} className="flex items-start gap-3 text-[16px] leading-[1.55]">
                      <CheckCircle2
                        className="w-5 h-5 shrink-0 text-[#FBBF24] mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-slate-100">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-700">
                <p className="text-xs leading-[1.6] text-slate-300 mb-5">
                  Scholarships &amp; sibling tuition grants (10%–40%) are evaluated during admissions
                  review without affecting seat eligibility.
                </p>
                <a
                  href="#admission-form"
                  className="inline-flex w-full items-center justify-center px-6 py-3.5 bg-[#F59E0B] text-[#0F172A] font-display font-bold text-sm tracking-[0.1em] uppercase hover:bg-[#FBBF24] transition-colors"
                >
                  Apply for {selectedFee.gradeLabel}
                </a>
              </div>
            </div>
          </div>

          {/* Complete K-12 Class Fee Comparison Matrix */}
          <div className="ssh-glow-card mt-10 bg-white/88 backdrop-blur-sm border border-slate-200 p-5 sm:p-8">
            <h3 className="font-display font-bold text-2xl text-[#0F172A] mb-4">
              Full School K–12 Fee Overview
            </h3>

            {/* Mobile stacked class cards */}
            <div className="md:hidden space-y-3">
              {CLASS_FEE_STRUCTURES.map((cls) => {
                const totals = calculateClassFeeTotal(cls);
                const isCurrent = cls.id === selectedClassId;
                return (
                  <button
                    key={cls.id}
                    type="button"
                    onClick={() => handleSelectClass(cls.id)}
                    className={`w-full text-left p-4 border transition-colors ${
                      isCurrent
                        ? 'bg-amber-50 border-[#8B1E2B]'
                        : 'bg-slate-50 border-slate-200 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2 pb-2.5 border-b border-slate-200">
                      <div>
                        <p className="font-display font-bold text-base text-[#0F172A]">
                          {cls.gradeLabel}
                        </p>
                        <p className="text-xs text-[#8B1E2B] font-medium">{cls.ageRange}</p>
                      </div>
                      <div className="text-right">
                        <span className="block text-[10px] uppercase tracking-[0.12em] text-slate-500">
                          Base Annual
                        </span>
                        <span className="font-mono-tabular font-bold text-lg text-[#8B1E2B]">
                          {formatCurrency(totals.baseAnnualTotal)}
                        </span>
                      </div>
                    </div>
                    <div className="mt-2.5 grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <span className="block text-slate-500">Registration</span>
                        <span className="font-mono-tabular font-semibold text-[#0F172A]">
                          {formatCurrency(cls.registrationFee)}
                        </span>
                      </div>
                      <div>
                        <span className="block text-slate-500">Tuition</span>
                        <span className="font-mono-tabular font-semibold text-[#0F172A]">
                          {formatCurrency(cls.annualTuition)}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="block text-slate-500">Labs &amp; Care</span>
                        <span className="font-mono-tabular font-semibold text-[#0F172A]">
                          {formatCurrency(cls.labLibraryFee + cls.activitiesMealsFee)}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Desktop full comparison table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full min-w-[680px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase tracking-[0.1em] text-[#8B1E2B]">
                    <th className="py-3 pr-4">Grade Class</th>
                    <th className="py-3 pr-4">Age</th>
                    <th className="py-3 pr-4 text-right">Registration</th>
                    <th className="py-3 pr-4 text-right">Annual Tuition</th>
                    <th className="py-3 pr-4 text-right">Labs &amp; Activities</th>
                    <th className="py-3 text-right">Base Annual Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm sm:text-base">
                  {CLASS_FEE_STRUCTURES.map((cls) => {
                    const totals = calculateClassFeeTotal(cls);
                    const isCurrent = cls.id === selectedClassId;
                    return (
                      <tr
                        key={cls.id}
                        className={isCurrent ? 'bg-amber-50 font-semibold' : 'hover:bg-slate-50'}
                      >
                        <td className="py-3.5 pr-4">
                          <button
                            type="button"
                            onClick={() => handleSelectClass(cls.id)}
                            className="text-left hover:text-[#8B1E2B] underline-offset-4 hover:underline"
                          >
                            {cls.gradeLabel}
                          </button>
                        </td>
                        <td className="py-3.5 pr-4 text-slate-600">{cls.ageRange}</td>
                        <td className="py-3.5 pr-4 text-right font-mono-tabular">
                          {formatCurrency(cls.registrationFee)}
                        </td>
                        <td className="py-3.5 pr-4 text-right font-mono-tabular">
                          {formatCurrency(cls.annualTuition)}
                        </td>
                        <td className="py-3.5 pr-4 text-right font-mono-tabular">
                          {formatCurrency(cls.labLibraryFee + cls.activitiesMealsFee)}
                        </td>
                        <td className="py-3.5 text-right font-mono-tabular font-bold text-[#8B1E2B]">
                          {formatCurrency(totals.baseAnnualTotal)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: General Documents & Admissions Timeline */}
      <section
        id="admission-requirements"
        className="relative bg-[#8B1E2B]/86 text-white py-20 px-6 overflow-hidden"
      >
        <div className="relative z-20 max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="ssh-glow-dark-card lg:col-span-5 bg-[#0F172A]/86 backdrop-blur-sm p-8 sm:p-10 border border-[#F59E0B]/30">
            <div className="flex items-center gap-2.5 text-[#FBBF24]">
              <FileText className="w-5 h-5" aria-hidden="true" />
              <span className="text-xs font-bold tracking-[0.16em] uppercase">
                Document Checklist
              </span>
            </div>
            <h2 className="mt-3 font-display font-bold text-3xl text-white">
              Required Admission Documents
            </h2>
            <p className="mt-3 text-sm text-slate-300 leading-[1.6]">
              Families prepare these six items prior to seat confirmation. Digital scans are
              accepted during initial review.
            </p>
            <ul className="mt-6 space-y-3.5">
              {GENERAL_ADMISSION_DOCUMENTS.map((doc) => (
                <li key={doc} className="flex items-start gap-3 text-[15px] leading-[1.55]">
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 text-[#FBBF24] mt-1"
                    aria-hidden="true"
                  />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#FBBF24]">
              02 · Step-by-Step Enrollment Process
            </p>
            <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-white">
              How Admission Works
            </h2>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {ADMISSION_TIMELINE_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="ssh-glow-card bg-white/90 backdrop-blur-sm text-[#0F172A] p-6"
                >
                  <div className="flex items-center justify-between text-xs font-mono-tabular font-bold uppercase tracking-[0.12em] text-[#8B1E2B]">
                    <span>Step {item.step}</span>
                    <span>{item.timing}</span>
                  </div>
                  <h3 className="mt-2 font-display font-bold text-xl text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.55] text-slate-700">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {OFFICIAL_ADMISSION_TERMS.map((term) => (
                <div
                  key={term.title}
                  className="ssh-glow-dark-card bg-[#0F172A]/82 border border-[#F59E0B]/30 p-4 text-xs leading-relaxed"
                >
                  <p className="font-bold uppercase tracking-[0.1em] text-[#FBBF24]">
                    {term.title}
                  </p>
                  <p className="mt-1.5 text-slate-200">{term.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Parent & Student Admission Request Form */}
      <section id="admission-form" className="relative py-20 px-6 bg-[#F8FAFC]/65">
        <div className="relative z-20 max-w-4xl mx-auto mb-8">
          <GoogleSheetsSyncBar contextLabel="Admissions Register" />
        </div>
        <div className="relative z-20 max-w-3xl mx-auto bg-[#0F172A]/88 backdrop-blur-sm text-white p-8 sm:p-12 border-t-4 border-t-[#8B1E2B] border border-slate-800 shadow-[0_24px_64px_rgba(15,23,42,0.22)]">
          {submittedRef ? (
            <div data-testid="admission-confirmation" className="py-4">
              <div className="flex items-center gap-2.5 text-[#FBBF24]">
                <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-[0.18em]">
                  Admission Request Registered
                </span>
              </div>

              <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-white">
                Application Received for {form.studentName}
              </h2>
              <p className="mt-4 text-base leading-[1.65] text-slate-200">
                Thank you, {form.applicantType === 'Parent' ? form.guardianName : form.studentName}.
                Our Admissions Office has logged your request for{' '}
                <span className="text-[#FBBF24] font-semibold">
                  {CLASS_FEE_STRUCTURES.find((c) => c.id === form.gradeClassId)?.gradeLabel}
                </span>{' '}
                ({form.enrollmentMode}) and recorded your email{' '}
                <span className="text-[#FBBF24]">{form.email}</span>.{' '}
                {spreadsheet
                  ? 'Confirm the prompt to publish this admission row into your Google Spreadsheet.'
                  : 'Connect Google Sheets above whenever you want to publish saved applications to your spreadsheet.'}
              </p>

              <dl className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 bg-[#8B1E2B]/40 border border-[#F59E0B]/35">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.12em] text-slate-300">
                    Admission Reference
                  </dt>
                  <dd className="mt-1 font-mono-tabular text-base font-bold text-[#FBBF24]">
                    {submittedRef}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.12em] text-slate-300">
                    Submitted By
                  </dt>
                  <dd className="mt-1 text-sm font-medium">{form.applicantType}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.12em] text-slate-300">
                    Base Class Tuition
                  </dt>
                  <dd className="mt-1 font-mono-tabular text-sm font-semibold text-[#FBBF24]">
                    {formatCurrency(
                      calculateClassFeeTotal(
                        CLASS_FEE_STRUCTURES.find((c) => c.id === form.gradeClassId) ??
                          selectedFee,
                        { boarding: form.enrollmentMode === 'Boarding' }
                      ).grandAnnualTotal
                    )}{' '}
                    / yr
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] border border-[#F59E0B]/50 text-[#FBBF24] hover:bg-[#F59E0B] hover:text-[#0F172A] transition-colors"
                >
                  Submit Another Request
                </button>
                <button
                  type="button"
                  onClick={onBackToSchool}
                  className="px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] bg-[#F59E0B] text-[#0F172A] hover:bg-[#FBBF24] transition-colors"
                >
                  Return to School Home
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FBBF24]">
                  03 · Samar Study Hall Admissions Office
                </p>
                <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-white">
                  Request Admission Online
                </h2>
                <p className="mt-2 text-sm leading-[1.6] text-slate-300">
                  Both parents/guardians and prospective upper-school students may initiate an
                  admission inquiry below.
                </p>
              </div>

              {/* Applicant Type Toggle: Parent vs Student */}
              <div>
                <span className="block text-xs uppercase tracking-[0.12em] text-slate-300 mb-2">
                  Who is submitting this request?
                </span>
                <div className="inline-flex gap-3">
                  {(['Parent', 'Student'] as const).map((role) => {
                    const active = form.applicantType === role;
                    return (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setForm((p) => ({ ...p, applicantType: role }))}
                        className={`min-h-[44px] px-5 py-2 text-xs font-bold uppercase tracking-[0.1em] transition-colors ${
                          active
                            ? 'bg-[#F59E0B] text-[#0F172A]'
                            : 'bg-slate-800 text-white hover:bg-slate-700'
                        }`}
                      >
                        {role === 'Parent' ? 'Parent / Guardian' : 'Student Applicant'}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="adm-student-name"
                    className="block text-xs uppercase tracking-[0.12em] text-slate-300 mb-1.5"
                  >
                    Student Full Name
                  </label>
                  <input
                    id="adm-student-name"
                    type="text"
                    value={form.studentName}
                    onChange={(e) => setForm((p) => ({ ...p, studentName: e.target.value }))}
                    placeholder="Oliver Bennett"
                    className="w-full min-h-[44px] px-3.5 py-2 bg-slate-800/80 border border-slate-600 text-white text-sm focus:border-[#F59E0B] focus:outline-none"
                  />
                  {errors.studentName && (
                    <p role="alert" className="mt-1 flex items-center gap-1.5 text-xs text-rose-300">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.studentName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="adm-guardian-name"
                    className="block text-xs uppercase tracking-[0.12em] text-slate-300 mb-1.5"
                  >
                    {form.applicantType === 'Parent'
                      ? 'Parent / Guardian Full Name'
                      : 'Parent / Guardian Contact Name'}
                  </label>
                  <input
                    id="adm-guardian-name"
                    type="text"
                    value={form.guardianName}
                    onChange={(e) => setForm((p) => ({ ...p, guardianName: e.target.value }))}
                    placeholder="Claire Bennett"
                    className="w-full min-h-[44px] px-3.5 py-2 bg-slate-800/80 border border-slate-600 text-white text-sm focus:border-[#F59E0B] focus:outline-none"
                  />
                  {errors.guardianName && (
                    <p role="alert" className="mt-1 flex items-center gap-1.5 text-xs text-rose-300">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.guardianName}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="adm-email"
                    className="block text-xs uppercase tracking-[0.12em] text-slate-300 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="adm-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="family@example.com"
                    className="w-full min-h-[44px] px-3.5 py-2 bg-slate-800/80 border border-slate-600 text-white text-sm focus:border-[#F59E0B] focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 flex items-center gap-1.5 text-xs text-rose-300">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="adm-phone"
                    className="block text-xs uppercase tracking-[0.12em] text-slate-300 mb-1.5"
                  >
                    Telephone Number
                  </label>
                  <input
                    id="adm-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="+91 98765 43210"
                    className="w-full min-h-[44px] px-3.5 py-2 bg-slate-800/80 border border-slate-600 text-white text-sm focus:border-[#F59E0B] focus:outline-none"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1 flex items-center gap-1.5 text-xs text-rose-300">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="adm-grade"
                    className="block text-xs uppercase tracking-[0.12em] text-slate-300 mb-1.5"
                  >
                    Applying Grade Class
                  </label>
                  <select
                    id="adm-grade"
                    value={form.gradeClassId}
                    onChange={(e) =>
                      handleSelectClass(e.target.value as ClassFeeStructure['id'])
                    }
                    className="w-full min-h-[44px] px-3.5 py-2 bg-[#0F172A] border border-slate-600 text-white text-sm focus:border-[#F59E0B] focus:outline-none"
                  >
                    {CLASS_FEE_STRUCTURES.map((cls) => (
                      <option key={cls.id} value={cls.id}>
                        {cls.gradeLabel} ({formatCurrency(calculateClassFeeTotal(cls).baseAnnualTotal)}/yr)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="adm-mode"
                    className="block text-xs uppercase tracking-[0.12em] text-slate-300 mb-1.5"
                  >
                    Enrollment Option
                  </label>
                  <select
                    id="adm-mode"
                    value={form.enrollmentMode}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        enrollmentMode: e.target.value as 'Day Scholar' | 'Boarding',
                      }))
                    }
                    className="w-full min-h-[44px] px-3.5 py-2 bg-[#0F172A] border border-slate-600 text-white text-sm focus:border-[#F59E0B] focus:outline-none"
                  >
                    <option value="Day Scholar">Day Scholar</option>
                    {selectedFee.boardingEligible && (
                      <option value="Boarding">Residential Boarding (Grades 9–12)</option>
                    )}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="adm-statement"
                  className="block text-xs uppercase tracking-[0.12em] text-slate-300 mb-1.5"
                >
                  Student Interests, Previous School &amp; Notes
                </label>
                <textarea
                  id="adm-statement"
                  rows={4}
                  value={form.statement}
                  onChange={(e) => setForm((p) => ({ ...p, statement: e.target.value }))}
                  placeholder="Share the student's current school, favorite academic subjects, arts or athletics interests, or questions about fee assistance..."
                  className="w-full px-3.5 py-2.5 bg-slate-800/80 border border-slate-600 text-white text-sm leading-relaxed focus:border-[#F59E0B] focus:outline-none"
                />
                {errors.statement && (
                  <p role="alert" className="mt-1 flex items-center gap-1.5 text-xs text-rose-300">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.statement}</span>
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={onBackToSchool}
                  className="px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] border border-slate-600 text-slate-200 hover:border-[#F59E0B] hover:text-[#FBBF24] transition-colors"
                >
                  Back to School
                </button>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.12em] bg-[#F59E0B] text-[#0F172A] hover:bg-[#FBBF24] transition-colors"
                >
                  Submit Admission Request
                </motion.button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
