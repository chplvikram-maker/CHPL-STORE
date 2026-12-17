# CHPL STORE — Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **Verified Identity Required**: No unauthenticated or unverified (`email_verified != true`) request may read or write any document.
2. **Supervisor / Admin Authority**: Only the bootstrapped supervisor (`chplvikram@gmail.com` with `email_verified == true`) or an explicitly registered `/admins/{uid}` document may create/delete employees, assign modules, update `odooConfig`, or set `physicalScore` / `supervisorVerified`.
3. **Master Gate for Subcollections**: A `/employees/{employeeId}/moduleProgress/{moduleId}` document cannot exist without a valid parent `/employees/{employeeId}` document. Only the parent employee's `ownerUid`, assigned `operatorUid`, or an `isAdmin()` may read/write progress.
4. **Tiered Practical Certification Lock**: An assigned operator (`operatorUid`) can update self-study fields (`completedStepNumbers`, `mistakeScenarioCompleted`, `theoryScore`, `simulationScore`, `mistakesCount`, `lastUpdated`, `updatedAt`) but can **never** set `supervisorVerified = true`, alter `physicalScore`, or modify `supervisorRemarks`.
5. **Strict Bounds & ID Hardening**: All document IDs match `^[a-zA-Z0-9_\-]+$` (`<= 128` chars), all strings enforce explicit `.size()` ceilings, arrays are strictly bounded (`assignedModules.size() <= 6`, `completedStepNumbers.size() <= 6`), and timestamps (`createdAt`, `updatedAt`) must equal `request.time`.
6. **Immutable Ownership & Audit Trail**: `ownerUid` and `createdAt` are immutable on update. `/trainingHistory` records cannot be edited after creation (`allow update: if false`).

## 2. The "Dirty Dozen" Attack Payloads (All Must Yield `PERMISSION_DENIED`)
1. **Shadow Ghost Field on Employee Create**: Payload adds `isAdmin: true` or `shadowRole: "super"` to `/employees/emp-x`.
2. **Email Spoofing Admin Bypass**: Token has `email: "chplvikram@gmail.com"` with `email_verified: false` attempting to list `/employees`.
3. **Self-Assigned Admin Escalation**: Non-admin authenticated user attempts `setDoc(/admins/{myUid}, { role: 'supervisor' })`.
4. **Self-Certification Bypass (Tier 2 Abuse)**: Employee operator updates `/employees/emp-1/moduleProgress/inward` attempting to set `supervisorVerified: true` and `physicalScore: 50`.
5. **Orphaned Progress Subcollection Write**: User attempts to create `/employees/nonexistent-emp/moduleProgress/inward` without parent `/employees/nonexistent-emp`.
6. **Orphaned History Write**: User attempts to create `/trainingHistory/hist-fake` referencing a nonexistent `employeeId`.
7. **OwnerUid Hijack on Update**: Authenticated user tries to update `/employees/emp-1` changing `ownerUid` to another user's UID.
8. **Client Timestamp Forgery**: Payload submits a custom past/future ISO string or wrong `Timestamp` instead of `request.time` for `createdAt`/`updatedAt`.
9. **Resource Exhaustion / ID Poisoning**: Document ID contains invalid path characters or exceeds 128 chars, or `remarks` exceeds 500 chars / `assignedModules` exceeds 6 items.
10. **Blanket Employee Scraping (`list`)**: Non-admin signed-in user executes an unscoped `collection('employees')` query without `operatorUid`/`ownerUid` match.
11. **PII / PIN Cross-User Read (`get`)**: Non-admin signed-in user tries `getDoc(/employees/emp-2)` belonging to another `ownerUid`/`operatorUid`.
12. **Audit History Tampering**: Non-admin or even employee tries `updateDoc` or `deleteDoc` on `/trainingHistory/hist-1` to erase a low score.
