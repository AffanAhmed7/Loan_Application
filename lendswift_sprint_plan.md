# LendSwift Digital Lending Platform - Project Methodology & Sprint Plan

## SECTION D1: OVERVIEW
| Sprint | Days | Focus | Key Deliverables |
|---|---|---|---|
| **Sprint 1: Foundation** | 1–5 | Project setup, core components, Steps 1–4 | Wizard component, 4 steps with validation, PIN code lookup |
| **Sprint 2: Complexity** | 6–10 | Steps 5–8, cross-step logic, auto-save | Conditional rendering, file upload, e-signature, auto-save |
| **Sprint 3: Quality** | 11–15 | Testing, accessibility, polish, documentation | 15+ E2E tests, WCAG audit, README, deployment |

---

## SECTION D2: DAILY BREAKDOWN

### DAY 1: Project Setup & Architecture Foundation
**Morning (4 hours):**
- Initialise Vite + React project: `npm create vite@latest loan-application -- --template react`.
- Install dependencies: `react-hook-form`, `@hookform/resolvers`, `zod`, `tailwindcss`, `postcss`, `autoprefixer`, `react-dropzone`, `react-signature-canvas`, `cypress`.
- Configure Tailwind CSS with custom theme colours (LendSwift brand: primary blue `#1F4E79`, accent green `#27AE60`, error red `#E74C3C`, warning amber `#F39C12`).
- Set up ESLint with Airbnb config + jsx-a11y plugin.
- Create the precise directory structure.

**Afternoon (4 hours):**
- Build Wizard component skeleton: step registry, currentStep state, next/prev navigation, progress calculation.
- Build `ProgressBar` component showing step names and completion percentage.
- Build `StepNavigation` component with Previous/Next/Save Draft buttons.
- Commit: `feat(setup): initialise project with Vite, Tailwind, RHF, Zod`

**End-of-Day Deliverable:** Running application displaying Wizard with empty step placeholders and functional navigation/progress bar. Minimum 3 commits.

---

### DAY 2: Reusable Form Components Library
**Morning:**
- Build `Input` component (label, error, help text, forwardRef).
- Build `Select` component (native and custom dropdown variants).
- Build `RadioGroup` component (horizontal and vertical layouts).
- Build `Checkbox` component with linked label.

**Afternoon:**
- Build `CurrencyInput` component with INR formatting (`1,00,000`).
- Build `MaskedInput` for PAN/Aadhaar (showing only last 4 characters).
- Build `ErrorMessage` component with `aria-live='polite'` and `role='alert'`.
- Write unit tests (Jest or Vitest) for at least 3 components.

**End-of-Day Deliverable:** 8 reusable, accessible, responsive form components in `src/components/common/`. Minimum 4 commits.

---

### DAY 3: Step 1 (Loan Type) & Step 2 (Personal Info)
**Morning:**
- Implement `step1Schema.js` (Zod).
- Build `Step1LoanType.jsx` with real-time validation.

**Afternoon:**
- Implement `step2Schema.js` (Zod).
- Build `Step2PersonalInfo.jsx` with date picker, gender, marital status, and mobile number validation.
- Implement cross-step dependency: DOB affects max loan tenure (age + tenure ≤ 65). Wire into Step 1.

**End-of-Day Deliverable:** Steps 1 and 2 fully functional. Minimum 4 commits.

---

### DAY 4: Step 3 (KYC) with Verification Simulation
**Morning:**
- Implement PAN algorithm (utils/validators.js).
- Implement Aadhaar Verhoeff checksum algorithm.
- Build `useVerification` hook.

**Afternoon:**
- Build `Step3KYC.jsx` with masked inputs.
- Implement verification simulation (1.5s delay -> green badge).
- Implement Aadhaar consent checkbox.
- Connect PAN verification status to Step 7 document requirements.

**End-of-Day Deliverable:** Step 3 KYC verification simulation complete. Minimum 4 commits.

---

### DAY 5: Step 4 (Address) with PIN Code Lookup
**Morning:**
- Create `utils/pinCodeData.json` (100+ sample PINs).
- Build `usePinCodeLookup` hook.

**Afternoon:**
- Build `Step4Address.jsx`.
- Implement state-PIN code cross-validation mismatch warnings.
- Sprint 1 review: Run Steps 1–4 end-to-end.

**End-of-Day Deliverable:** Step 4 complete. Sprint 1 complete. Minimum 4 commits.

---

### DAY 6: Step 5 (Employment & Income) - The Hardest Step
**Full Day:**
- Implement `step5Schema.js` using `z.discriminatedUnion()`.
- Build `Step5Employment.jsx` with dynamic sub-forms.
- Implement 15-character GST validation.
- Wire income to Step 8 EMI affordability check.
- Validate employment type against Business Loan selection from Step 1.

**End-of-Day Deliverable:** Step 5 with dynamic sub-forms and GST validation. Minimum 3 commits.

---

### DAY 7: Step 6 (Co-Applicant) & Auto-Save Implementation
**Morning:**
- Build `Step6CoApplicant.jsx` as conditional step.
- Implement visibility logic (loan type + amount).
- Build co-applicant PAN verification and consent.

**Afternoon:**
- Build `utils/encryption.js` (AES-256-GCM).
- Build `hooks/useAutoSave.js`.
- Build `hooks/useFormPersistence.js` for resume modal.
- Test auto-save functionality.

**End-of-Day Deliverable:** Step 6 conditional rendering + Encrypted Auto-save. Minimum 4 commits.

---

### DAY 8: Step 7 (Document Upload & E-Signature)
**Morning:**
- Build `FileUpload` via React Dropzone.
- Implement Canvas API image compression (< 2MB).

**Afternoon:**
- Build `SignatureCanvas` via `react-signature-canvas`.
- Build `Step7Documents.jsx` with conditional document requirements.
- Display document checklist status.

**End-of-Day Deliverable:** Step 7 complete with Drag-and-drop, compression, and signature. Minimum 4 commits.

---

### DAY 9: Step 8 (Review & Pre-Approval Summary)
**Morning:**
- Build `utils/emiCalculator.js`.
- Build Pre-Approval Summary card (Indian number format).

**Afternoon:**
- Build `Step8Review.jsx` (section summaries, Edit links, consents, Submit button).
- Implement EMI-to-income ratio validation (FOIR warning > 50%).
- Build success modal (UUID reference).

**End-of-Day Deliverable:** Complete 8-step form navigable end-to-end. Minimum 4 commits.

---

### DAY 10: Cross-Step Validation & Polish
**Full Day:**
- Implement ALL 14 cross-step validation dependencies.
- Build `schemaFactory.js` to return appropriate schema based on complete state.
- Test all combinations.
- Fix navigation edge cases (browser back button, conditional skip logic).
- Sprint 2 review.

**End-of-Day Deliverable:** Cross-step validation rock solid. Sprint 2 complete. Minimum 4 commits.

---

### DAY 11: E2E Test Suite - Happy Paths
**Full Day:**
- Write 3 E2E test suites for Personal, Home, and Business loans.
- Create JSON test fixtures.
- Create custom Cypress commands (`fillStep1`, `fillStep2`, etc.).

**End-of-Day Deliverable:** 3 Happy path E2E tests passing. Minimum 3 commits.

---

### DAY 12: E2E Test Suite - Edge Cases & Validation
**Full Day:**
- Write validation error tests.
- Write auto-save and resume test.
- Write file upload test (oversized, wrong type, compression check).
- Write E-signature validation test.

**End-of-Day Deliverable:** 12+ E2E tests total. Minimum 3 commits.

---

### DAY 13: E2E Stress Test & Keyboard Navigation
**Morning:**
- Write `keyboard-navigation.cy.js` (Tab, Enter, Space only).

**Afternoon:**
- Write `stress-test.cy.js` (Rapid navigation, double-submit, max-length values, sanitisation).
- Verify total is 15+ user journeys.

**End-of-Day Deliverable:** 15+ E2E tests passing including stress/keyboard. Minimum 3 commits.

---

### DAY 14: Accessibility Audit & Responsive Polish
**Morning:**
- Run Lighthouse accessibility audit (Target: 90+).
- Run axe-core via `cypress-axe`. Fix violations.
- Verify ARIA labels and colour contrast.

**Afternoon:**
- Test across 7 viewports (320px to 1920px).
- Test cross-browser compatibility.
- Create screenshots for README.

**End-of-Day Deliverable:** Lighthouse 90+, axe-core clean, fully responsive. Minimum 3 commits.

---

### DAY 15: Documentation, Deployment & Final Submission
**Morning:**
- Write comprehensive `README.md`.
- Deploy (Vercel/Netlify).
- Write `ARCHITECTURE.md` documenting critical flows.

**Afternoon:**
- Final walkthrough.
- Run Cypress suite.
- Run ESLint (Zero errors).
- Clean up TODOs and `console.log`.
- Transfer repository.

**End-of-Day Deliverable:** Repository transferred. Tests passing. Clean ESLint. Final commit `chore: prepare for submission`.
