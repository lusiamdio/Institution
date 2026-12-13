import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Calculator,
  Award,
} from 'lucide-react';
import { PayPalSvg, StripeSvg, PaymytuitionSvg } from './icons/IntegrationSvgs';
import {
  calculateInstitutionPricing,
  BillingCycle,
  SupportedCurrency,
} from '../utils/institutionUtils';

interface SubscriptionViewProps {
  onSelectPlan: (planName: string) => void;
  title: string;
  subtitle: string;
}

const SubscriptionView: React.FC<SubscriptionViewProps> = ({
  onSelectPlan,
  title,
  subtitle,
}) => {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [instructorsCount, setInstructorsCount] = useState<number>(12);
  const [activeStudentsCount, setActiveStudentsCount] = useState<number>(850);
  const [currency, setCurrency] = useState<SupportedCurrency>('USD');

  const pricing = useMemo(
    () =>
      calculateInstitutionPricing({
        billingCycle,
        currency,
        instructorsCount,
      }),
    [billingCycle, currency, instructorsCount]
  );

  return (
    <div className="min-h-screen bg-[#080B10] text-zinc-100 py-12 px-4 sm:px-6 lg:px-8 selection:bg-crimson selection:text-white">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* HERO HEADER */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-crimson/15 border border-crimson/30 text-crimson text-xs font-mono font-bold tracking-wider uppercase">
            <Sparkles size={13} />
            <span>Sovereign Institutional Infrastructure</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight leading-tight">
            {title}
          </h1>

          <p className="text-sm sm:text-base text-zinc-400 font-sans leading-relaxed">
            {subtitle}
          </p>

          {/* Currency & Billing Cycle Toggle */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="inline-flex p-1 bg-[#141B26] border border-zinc-800 rounded-2xl shadow-inner">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-5 py-2 rounded-xl text-xs font-mono font-bold transition cursor-pointer ${
                  billingCycle === 'monthly'
                    ? 'bg-crimson text-white shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Monthly Billing
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('yearly')}
                className={`px-5 py-2 rounded-xl text-xs font-mono font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  billingCycle === 'yearly'
                    ? 'bg-crimson text-white shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span>Yearly Payment</span>
                <span className="px-1.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 text-[10px] uppercase font-bold border border-emerald-500/30">
                  Save 20%
                </span>
              </button>
            </div>

            <div className="flex items-center gap-1 bg-[#141B26] border border-zinc-800 rounded-xl p-1 font-mono text-xs">
              {(['USD', 'EUR', 'GBP'] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurrency(c)}
                  className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                    currency === c
                      ? 'bg-zinc-800 text-white font-bold'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* INSTITUTION PLAN PRESENTATION ($999.99/mo + $5 ONCE-OFF ONBOARDING FEE) */}
        <div className="space-y-8 animate-in fade-in duration-300">
          <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-b from-[#141B26] to-[#0E131C] border-2 border-amber-500/60 shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="p-8 sm:p-12 space-y-8 relative z-10">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-zinc-800 pb-8">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-mono text-[10px] uppercase font-bold tracking-wider border border-amber-500/40">
                      Institutional Academic Suite
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-mono text-[10px] uppercase font-bold border border-emerald-500/30">
                      Accredited Partner
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white">
                    Higher Education & Enterprise Plan
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-2 max-w-xl">
                    Deploy an enterprise-grade academic campus with sovereign W3C credentials, cohort governance, faculty provisioning, and custom domain white-labeling.
                  </p>
                </div>

                {/* Monthly vs Yearly Price Box */}
                <div className="text-left sm:text-right shrink-0 font-mono bg-slate-900/80 p-5 rounded-2xl border border-zinc-800 shadow-inner">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-5xl font-extrabold text-amber-400">
                      {pricing.symbol}
                      {pricing.effectiveMonthlyConverted.toFixed(2)}
                    </span>
                    <span className="text-xs text-zinc-400 font-normal">/ month</span>
                  </div>
                  {billingCycle === 'yearly' ? (
                    <p className="text-xs text-emerald-400 font-semibold mt-1">
                      Billed annually at {pricing.symbol}
                      {pricing.yearlyTotalConverted.toFixed(2)}
                      <span className="block text-[11px] text-zinc-400">
                        (Save {pricing.symbol}
                        {pricing.yearlySavingsConverted.toFixed(2)}/yr)
                      </span>
                    </p>
                  ) : (
                    <p className="text-[11px] text-zinc-400 mt-1">
                      Billed monthly &bull; Dedicated Account Director
                    </p>
                  )}
                </div>
              </div>

              {/* Institution Real-Time Fee & Faculty Calculator */}
              <div className="p-6 rounded-2xl bg-[#080B10] border border-zinc-800 space-y-5">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-3 gap-3 flex-wrap">
                  <div className="flex items-center gap-2">
                    <Calculator size={18} className="text-amber-400" />
                    <div>
                      <h4 className="text-xs font-mono font-bold uppercase text-white tracking-wider">
                        Real-Time Faculty Onboarding & Seat Calculator
                      </h4>
                      <p className="text-[11px] text-zinc-400">
                        Includes the mandated <strong className="text-amber-300">$5.00 once-off fee</strong> per new faculty member onboarded.
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-300 font-mono text-[11px] font-bold border border-amber-500/20">
                    $5 Once-Off / Faculty
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono mb-2">
                      <span className="text-zinc-300">
                        Faculty to Onboard ({instructorsCount} Faculty)
                      </span>
                      <span className="text-amber-400 font-bold">
                        {pricing.symbol}
                        {pricing.onboardingFeesConverted.toFixed(2)} once-off
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="100"
                      step="1"
                      value={instructorsCount}
                      onChange={(e) => setInstructorsCount(Number(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                      aria-label="Faculty members to onboard"
                    />
                    <span className="text-[10px] text-zinc-500 font-mono mt-1 block">
                      Calculated as {instructorsCount} &times; $5.00 once-off onboarding fee
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-mono mb-2">
                      <span className="text-zinc-300">Active Cohort Capacity</span>
                      <span className="text-emerald-400 font-bold">
                        {activeStudentsCount} enrolled
                      </span>
                    </div>
                    <input
                      type="range"
                      min="100"
                      max="5000"
                      step="50"
                      value={activeStudentsCount}
                      onChange={(e) => setActiveStudentsCount(Number(e.target.value))}
                      className="w-full accent-emerald-500 cursor-pointer"
                      aria-label="Active cohort capacity"
                    />
                    <span className="text-[10px] text-emerald-500/80 font-mono mt-1 block">
                      Unlimited concurrent bandwidth included in plan
                    </span>
                  </div>
                </div>

                {/* Itemized Total Invoice Snapshot */}
                <div className="p-4 rounded-xl bg-[#141B26] border border-zinc-800 font-mono text-xs space-y-2">
                  <div className="flex justify-between text-zinc-300">
                    <span>Institutional Platform Subscription ({billingCycle})</span>
                    <span>
                      {pricing.symbol}
                      {pricing.subscriptionAmountConverted.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-zinc-300">
                    <span>
                      Faculty Onboarding Fee ({instructorsCount} &times; $5.00 once-off)
                    </span>
                    <span className="text-amber-400">
                      +{pricing.symbol}
                      {pricing.onboardingFeesConverted.toFixed(2)}
                    </span>
                  </div>
                  <div className="border-t border-zinc-700/80 pt-2 flex justify-between text-white font-bold text-sm">
                    <span>Estimated First Invoice Total</span>
                    <span className="text-emerald-400">
                      {pricing.symbol}
                      {pricing.firstInvoiceTotalConverted.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Enterprise Features Matrix */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  'Unlimited Department & Faculty Accreditation Roster',
                  'Sovereign W3C Cryptographic DID Degree Issuance',
                  'White-Label Institution Portal (Custom Domain & Logo)',
                  'LMS Integrations: Moodle Academic Hub & Google Classroom',
                  'Global Payment Processing via Paymytuition & Stripe',
                  'Real-Time Cohort Analytics & Proctoring Audit Logs',
                  '99.99% Guaranteed SLA Uptime & Priority Support Lead',
                  'Compliant with International Higher-Ed Data Standards',
                ].map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                    <CheckCircle2 size={16} className="text-amber-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Activate Institution CTA */}
              <div className="space-y-4 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectPlan('Institutional Academic Enterprise Plan')}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-slate-950 font-serif font-bold text-base shadow-xl hover:shadow-amber-900/30 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Deploy Institutional Academic Platform</span>
                  <ArrowRight size={18} />
                </button>

                <div className="flex flex-wrap items-center justify-between text-xs text-zinc-400 font-mono gap-3 pt-2">
                  <div className="flex items-center gap-3">
                    <span className="text-zinc-500 text-[11px]">
                      Supported Institution Wallets:
                    </span>
                    <div className="flex items-center gap-2">
                      <PaymytuitionSvg className="w-5 h-5" />
                      <StripeSvg className="w-5 h-5" />
                      <PayPalSvg className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-amber-400">
                    <Award size={14} />
                    <span>Official Academic Charter Guarantee</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionView;