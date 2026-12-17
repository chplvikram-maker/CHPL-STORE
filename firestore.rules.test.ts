/**
 * Firestore Security Rules Test Specification (Dirty Dozen Verification)
 * Verifies that all 12 adversarial payloads against Identity, Integrity, and State
 * are rejected with PERMISSION_DENIED by firestore.rules.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  collectionPath: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  expectedOutcome: 'PERMISSION_DENIED';
  description: string;
}

export const DIRTY_DOZEN_TESTS: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Shadow Ghost Field on Employee Create',
    collectionPath: 'employees/emp-shadow',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'Payload includes extra ghost key `isAdmin: true` rejected by keys().hasOnly().',
  },
  {
    id: 2,
    name: 'Unverified Email Spoofing Admin Bypass',
    collectionPath: 'employees',
    operation: 'list',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'Auth token with admin email but email_verified: false is rejected by isVerifiedSignedIn().',
  },
  {
    id: 3,
    name: 'Self-Assigned Admin Escalation',
    collectionPath: 'admins/attacker-uid',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'Non-bootstrapped user cannot create their own /admins/{uid} document.',
  },
  {
    id: 4,
    name: 'Employee Self-Certification Bypass',
    collectionPath: 'employees/emp-1/moduleProgress/inward',
    operation: 'update',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'Operator UID cannot modify physicalScore or supervisorVerified via affectedKeys().hasOnly().',
  },
  {
    id: 5,
    name: 'Orphaned Subcollection Progress Create',
    collectionPath: 'employees/missing-emp/moduleProgress/inward',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'Parent employee existence check via exists() blocks orphaned progress documents.',
  },
  {
    id: 6,
    name: 'Orphaned Training History Create',
    collectionPath: 'trainingHistory/hist-orphan',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'History entry referencing nonexistent employeeId is rejected by exists() check.',
  },
  {
    id: 7,
    name: 'OwnerUid Hijack on Employee Update',
    collectionPath: 'employees/emp-1',
    operation: 'update',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'Immutable ownerUid and createdAt checks block ownership reassignment.',
  },
  {
    id: 8,
    name: 'Timestamp Forgery on Create/Update',
    collectionPath: 'employees/emp-time',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'createdAt != request.time or updatedAt != request.time is rejected.',
  },
  {
    id: 9,
    name: 'ID Poisoning & Unbounded String/Array Payload',
    collectionPath: 'employees/' + 'a'.repeat(150),
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'isValidId() and .size() bounds block >128 char IDs and oversized payloads.',
  },
  {
    id: 10,
    name: 'Blanket Employee List Scraping',
    collectionPath: 'employees',
    operation: 'list',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'Unscoped list query by non-admin user fails resource.data ownership check.',
  },
  {
    id: 11,
    name: 'Cross-Tenant Employee Get (PIN/PII Leak)',
    collectionPath: 'employees/emp-2',
    operation: 'get',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'Non-admin user without ownerUid or operatorUid match cannot read another employee.',
  },
  {
    id: 12,
    name: 'Audit History Tampering',
    collectionPath: 'trainingHistory/hist-1',
    operation: 'update',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'Training history updates are unconditionally denied (allow update: if false).',
  },
];
