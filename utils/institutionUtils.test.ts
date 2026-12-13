import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateInstitutionPricing,
  upsertInstitutionCourse,
  summarizeInstitutionCourses,
  applyInstitutionCourseSave,
  filterEcosystemInstitutions,
  filterAccreditationRecords,
} from './institutionUtils.ts';
import { fullInstitutionData } from '../constants.ts';
import type { Course } from '../types.ts';
import type { AccreditationRecord } from '../services/accreditationService.ts';

test('calculateInstitutionPricing computes monthly USD pricing with $5 per instructor onboarding fee', () => {
  const res = calculateInstitutionPricing({
    billingCycle: 'monthly',
    currency: 'USD',
    instructorsCount: 12,
  });

  assert.equal(res.symbol, '$');
  assert.equal(res.effectiveMonthlyConverted, 999.99);
  assert.equal(res.onboardingFeesConverted, 60.0);
  assert.equal(res.firstInvoiceTotalConverted, 1059.99);
});

test('calculateInstitutionPricing applies 20% discount for yearly billing and converts currencies', () => {
  const yearlyUsd = calculateInstitutionPricing({
    billingCycle: 'yearly',
    currency: 'USD',
    instructorsCount: 10,
  });

  assert.equal(yearlyUsd.yearlyTotalUsd, 9599.9);
  assert.equal(yearlyUsd.yearlyEffectiveMonthlyUsd, 799.99);
  assert.equal(yearlyUsd.yearlySavingsUsd, 2399.98);
  assert.equal(yearlyUsd.firstInvoiceTotalConverted, 9649.9);

  const monthlyEur = calculateInstitutionPricing({
    billingCycle: 'monthly',
    currency: 'EUR',
    instructorsCount: 10,
  });
  assert.equal(monthlyEur.symbol, '€');
  assert.equal(monthlyEur.onboardingFeesConverted, 46.0);
});

test('upsertInstitutionCourse appends new course and updates existing course in place', () => {
  const baseCourse: Course = {
    id: 'c-1',
    title: 'Distributed Systems',
    instructor: 'Dr. Reed',
    imageUrl: 'https://example.com/1.png',
    progress: 0,
    category: 'Engineering',
    description: 'Initial',
    modules: [],
    isDraft: false,
    status: 'active',
  };

  const added = upsertInstitutionCourse([], baseCourse);
  assert.equal(added.length, 1);
  assert.equal(added[0].title, 'Distributed Systems');

  const updated = upsertInstitutionCourse(added, { ...baseCourse, title: 'Distributed Systems II', isDraft: true });
  assert.equal(updated.length, 1);
  assert.equal(updated[0].title, 'Distributed Systems II');
  assert.equal(summarizeInstitutionCourses(updated).drafts, 1);
});

test('applyInstitutionCourseSave updates institution courses and syncs activeCourses metric', () => {
  const newCourse: Course = {
    id: 'c-101',
    title: 'Sovereign Governance 101',
    instructor: 'Dr. Evelyn Reed',
    imageUrl: 'https://example.com/gov.png',
    progress: 0,
    category: 'Governance',
    description: 'Course description',
    modules: [],
    isDraft: false,
    status: 'active',
  };

  const nextData = applyInstitutionCourseSave(fullInstitutionData, newCourse);
  assert.equal(nextData.courses.length, fullInstitutionData.courses.length + 1);
  assert.equal(nextData.analytics.activeCourses, nextData.courses.length);
});

test('filterEcosystemInstitutions matches name, location, or badge case-insensitively', () => {
  const sample = [
    {
      id: '1',
      name: 'CogniSacra Sovereign Academy',
      tagline: 'Test',
      location: 'Nairobi, Kenya',
      type: 'University',
      badge: 'Official Host Campus',
      logo: 'logo.png',
    },
    {
      id: '2',
      name: 'Oxford Fellowship',
      tagline: 'Test',
      location: 'Oxford, UK',
      type: 'College',
      badge: 'Accredited Partner',
      logo: 'logo2.png',
    },
  ];

  assert.deepEqual(filterEcosystemInstitutions(sample, ''), []);
  assert.equal(filterEcosystemInstitutions(sample, 'nairobi').length, 1);
  assert.equal(filterEcosystemInstitutions(sample, 'accredited').length, 1);
});

test('filterAccreditationRecords filters by targetRole and search query', () => {
  const records: AccreditationRecord[] = [
    {
      id: '1',
      code: 'COG-STU-2026-9F4B',
      targetRole: 'learner',
      memberName: 'Kofi Mensah',
      memberEmail: 'k.mensah@cognisacra.edu',
      institutionId: 'inst-1',
      institutionName: 'CogniSacra',
      campusName: 'Nairobi',
      department: 'Computer Science',
      program: 'B.Sc',
      issuedAt: '2026-06-15',
      expiresAt: '2027-06-15',
      status: 'active',
      accreditationHash: '0x123',
    },
    {
      id: '2',
      code: 'COG-LEC-2026-7A1C',
      targetRole: 'instructor',
      memberName: 'Dr. Sarah Mwangi',
      memberEmail: 's.mwangi@cognisacra.edu',
      institutionId: 'inst-1',
      institutionName: 'CogniSacra',
      campusName: 'Nairobi',
      department: 'Agronomy',
      program: 'Senior Lecturer',
      issuedAt: '2026-06-10',
      expiresAt: '2028-06-10',
      status: 'active',
      accreditationHash: '0x456',
    },
  ];

  assert.equal(filterAccreditationRecords(records, '', 'all').length, 2);
  assert.equal(filterAccreditationRecords(records, '', 'instructor').length, 1);
  assert.equal(filterAccreditationRecords(records, 'kofi', 'learner').length, 1);
  assert.equal(filterAccreditationRecords(records, 'kofi', 'instructor').length, 0);
});
