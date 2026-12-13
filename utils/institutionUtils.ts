import { Course, FullInstitutionData } from '../types';
import type { AccreditationRecord } from '../services/accreditationService';

export type BillingCycle = 'monthly' | 'yearly';
export type SupportedCurrency = 'USD' | 'EUR' | 'GBP';

export const INSTITUTION_MONTHLY_PRICE_USD = 999.99;
export const INSTITUTION_YEARLY_DISCOUNT = 0.20;
export const INSTITUTION_INSTRUCTOR_ONBOARDING_FEE_USD = 5.00;

export const CURRENCY_RATES: Record<SupportedCurrency, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
};

export const CURRENCY_SYMBOLS: Record<SupportedCurrency, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
};

export interface InstitutionPricingBreakdown {
  currency: SupportedCurrency;
  symbol: string;
  rate: number;
  billingCycle: BillingCycle;
  instructorsCount: number;
  monthlyPriceUsd: number;
  yearlyTotalUsd: number;
  yearlyEffectiveMonthlyUsd: number;
  yearlySavingsUsd: number;
  onboardingFeesUsd: number;
  subscriptionAmountConverted: number;
  onboardingFeesConverted: number;
  effectiveMonthlyConverted: number;
  yearlyTotalConverted: number;
  yearlySavingsConverted: number;
  firstInvoiceTotalConverted: number;
}

export function calculateInstitutionPricing(params: {
  billingCycle: BillingCycle;
  currency: SupportedCurrency;
  instructorsCount: number;
}): InstitutionPricingBreakdown {
  const safeInstructors = Math.max(0, Math.floor(params.instructorsCount || 0));
  const rate = CURRENCY_RATES[params.currency] ?? 1;
  const symbol = CURRENCY_SYMBOLS[params.currency] ?? '$';

  const monthlyPriceUsd = INSTITUTION_MONTHLY_PRICE_USD;
  const yearlyTotalUsd = Number((monthlyPriceUsd * 12 * (1 - INSTITUTION_YEARLY_DISCOUNT)).toFixed(2));
  const yearlyEffectiveMonthlyUsd = Number((yearlyTotalUsd / 12).toFixed(2));
  const yearlySavingsUsd = Number((monthlyPriceUsd * 12 - yearlyTotalUsd).toFixed(2));
  const onboardingFeesUsd = Number((safeInstructors * INSTITUTION_INSTRUCTOR_ONBOARDING_FEE_USD).toFixed(2));

  const subscriptionUsd = params.billingCycle === 'monthly' ? monthlyPriceUsd : yearlyTotalUsd;
  const subscriptionAmountConverted = Number((subscriptionUsd * rate).toFixed(2));
  const onboardingFeesConverted = Number((onboardingFeesUsd * rate).toFixed(2));
  const effectiveMonthlyConverted = Number(
    ((params.billingCycle === 'monthly' ? monthlyPriceUsd : yearlyEffectiveMonthlyUsd) * rate).toFixed(2)
  );
  const yearlyTotalConverted = Number((yearlyTotalUsd * rate).toFixed(2));
  const yearlySavingsConverted = Number((yearlySavingsUsd * rate).toFixed(2));
  const firstInvoiceTotalConverted = Number(
    ((subscriptionUsd + onboardingFeesUsd) * rate).toFixed(2)
  );

  return {
    currency: params.currency,
    symbol,
    rate,
    billingCycle: params.billingCycle,
    instructorsCount: safeInstructors,
    monthlyPriceUsd,
    yearlyTotalUsd,
    yearlyEffectiveMonthlyUsd,
    yearlySavingsUsd,
    onboardingFeesUsd,
    subscriptionAmountConverted,
    onboardingFeesConverted,
    effectiveMonthlyConverted,
    yearlyTotalConverted,
    yearlySavingsConverted,
    firstInvoiceTotalConverted,
  };
}

export function upsertInstitutionCourse(courses: Course[], updatedCourse: Course): Course[] {
  const existingIndex = courses.findIndex((c) => c.id === updatedCourse.id);
  if (existingIndex > -1) {
    const next = [...courses];
    next[existingIndex] = updatedCourse;
    return next;
  }
  return [...courses, updatedCourse];
}

export function summarizeInstitutionCourses(courses: Course[]) {
  const total = courses.length;
  const drafts = courses.filter((c) => Boolean(c.isDraft)).length;
  const published = total - drafts;
  const active = courses.filter((c) => !c.isDraft && c.status !== 'archived').length;
  return { total, drafts, published, active };
}

export function applyInstitutionCourseSave(
  institutionData: FullInstitutionData,
  updatedCourse: Course
): FullInstitutionData {
  const nextCourses = upsertInstitutionCourse(institutionData.courses || [], updatedCourse);
  const summary = summarizeInstitutionCourses(nextCourses);
  return {
    ...institutionData,
    courses: nextCourses,
    analytics: {
      ...institutionData.analytics,
      activeCourses: summary.total,
    },
  };
}

export interface EcosystemInstitutionSummary {
  id: string;
  name: string;
  tagline: string;
  location: string;
  type: string;
  badge: string;
  logo: string;
}

export function filterEcosystemInstitutions(
  institutions: EcosystemInstitutionSummary[],
  searchTerm: string
): EcosystemInstitutionSummary[] {
  const normalized = searchTerm.trim().toLowerCase();
  if (!normalized) return [];
  return institutions.filter(
    (inst) =>
      inst.name.toLowerCase().includes(normalized) ||
      inst.location.toLowerCase().includes(normalized) ||
      inst.type.toLowerCase().includes(normalized) ||
      inst.badge.toLowerCase().includes(normalized)
  );
}

export function filterAccreditationRecords(
  records: AccreditationRecord[],
  query: string,
  roleFilter: 'all' | 'learner' | 'instructor'
): AccreditationRecord[] {
  const q = query.trim().toLowerCase();
  return records.filter((rec) => {
    const matchesRole = roleFilter === 'all' || rec.targetRole === roleFilter;
    if (!matchesRole) return false;
    if (!q) return true;
    return (
      rec.code.toLowerCase().includes(q) ||
      rec.memberName.toLowerCase().includes(q) ||
      rec.memberEmail.toLowerCase().includes(q) ||
      rec.department.toLowerCase().includes(q)
    );
  });
}
