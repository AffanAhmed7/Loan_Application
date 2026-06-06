# Master Architecture Blueprint: Digital Loan Application Platform

## SECTION 1: FORM ENGINEERING ARCHITECTURE

### The Criticality of Form Engineering in Fintech
In digital lending, forms are not just data collection endpoints; they are the primary interaction surface for risk assessment, compliance, and user conversion. A poorly engineered form leads to high abandonment rates (drop-off) and data integrity issues, which directly translate to lost revenue and compliance violations.

### Controlled vs Uncontrolled Components
- **Controlled Components (`useState`)**: Synchronize input values with React state. Every keystroke triggers a component re-render. In a form with 50+ fields, this leads to an O(n) rendering penalty, causing typing lag on low-end mobile devices.
- **Uncontrolled Components (`useRef`)**: Rely on DOM state. Values are only extracted when needed (e.g., on submit). 

### React Hook Form (RHF) Performance Advantages
RHF leverages uncontrolled inputs via the `register` function, bypassing React's rendering cycle for keystrokes while still providing a robust API for validation and state tracking.
- **Re-render Isolation**: RHF isolates re-renders to the specific input field being interacted with, or explicitly watched fields via `useWatch`.
- **Large Form Considerations**: By separating the form context (`FormProvider`) and subscribing only specific components to form state changes, we ensure that navigating a 50+ field wizard remains performant.
- **Mobile-First**: Smooth typing and immediate feedback are critical for mobile users. RHF's architecture ensures 60fps performance even on 320px viewports.

---

## SECTION 2: REACT 18+ ARCHITECTURE

### Optimization Strategies
- **`useTransition`**: Utilized during Step transitions. When a user clicks "Next", `useTransition` allows us to mark the state update (changing the step index) as a non-urgent transition. This keeps the UI responsive (e.g., showing a spinner on the button) while the next step component renders in the background.
- **`useDeferredValue`**: Applied to the EMI Calculator and Pre-Approval Scoring Engine. As the user adjusts their requested loan amount or income, the heavy scoring calculation is deferred, ensuring typing remains lag-free.
- **`React.lazy` & `Suspense`**: The wizard utilizes lazy loading for step components. The initial JavaScript bundle only contains the Wizard Controller and Step 1. Subsequent steps are fetched dynamically.

### Implementation Mapping
- **Lazy Loading Strategy**: `const Step2 = lazy(() => import('./steps/PersonalInfo'))`
- **Suspense Fallback**: A skeleton loader matching the height of the average step.

---

## SECTION 3: REACT HOOK FORM ARCHITECTURE

### Architecture Design
We employ a decentralized form architecture using `FormProvider`.

1. **`useForm` Initialization**: Instantiated once at the top-level `LoanApplicationWizard` component.
2. **`FormProvider`**: Wraps the entire step registry, allowing deeply nested components to access the form context without prop drilling.
3. **`useFormContext`**: Used by individual Step components to access `register`, `formState.errors`, and `setValue`.
4. **`useWatch`**: Used for Conditional Rendering (e.g., watching `loanType` to render Business fields). It subscribes only the exact wrapper component to the state change.
5. **`useFieldArray`**: Used for dynamic address entries or co-applicant additions.
6. **`trigger`**: Executed explicitly on "Next" button click to validate only the current step's fields before allowing progression.
7. **`setValue` / `reset`**: Used to populate the form during Auto-Save Resume or Address Auto-fill.
8. **Resolver Pattern**: Zod integration via `@hookform/resolvers/zod`.

### State Flow
Local keystrokes remain in DOM/RHF internal state -> On "Next", `trigger()` fires -> If valid, data syncs to Zustand/LocalStorage -> Step index increments.

---

## SECTION 4: ZOD VALIDATION ARCHITECTURE

### Enterprise-Grade Schema Design
We utilize a dynamic schema factory that resolves based on the current step and the selected `LoanType` (`z.discriminatedUnion`).

- **Per-Step Schemas**: Each step exports its own Zod schema.
- **Master Schema**: An aggregation of all step schemas for final pre-submission validation.
- **Cross-step Validation**: Validated at Step 9 (Review) to ensure no conflicting data was introduced.

### Validation Examples

**1. PAN Validation:**
```typescript
z.string().regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "Invalid PAN format")
```

**2. Aadhaar Validation:**
```typescript
z.string().regex(/^\d{12}$/, "Aadhaar must be exactly 12 digits")
```

**3. Conditional Validation (Business Loan GST):**
```typescript
z.object({
  loanType: z.enum(["PERSONAL", "HOME", "BUSINESS"]),
  gstNumber: z.string().optional()
}).superRefine((data, ctx) => {
  if (data.loanType === "BUSINESS" && !data.gstNumber) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "GST is required", path: ["gstNumber"] });
  }
})
```

**4. Income & EMI Ratio Validation:**
```typescript
z.object({
  monthlyIncome: z.number().min(15000, "Minimum income is ₹15,000"),
  existingEMI: z.number()
}).refine(data => (data.existingEMI / data.monthlyIncome) < 0.5, {
  message: "FOIR (Fixed Obligation to Income Ratio) cannot exceed 50%",
  path: ["existingEMI"]
})
```

---

## SECTION 5: WIZARD ARCHITECTURE

### Step Registry Pattern
A configuration-driven approach where steps are defined as objects in an array, removing the need for massive `switch` statements.

### The 10 Steps
1. **Loan Type Selection**: Select Personal, Home, or Business.
2. **Personal Information**: Name, DOB, Contact.
3. **Address Information**: Current/Permanent, PIN code lookup.
4. **Employment / Business**: Employer details, income, GST (conditional).
5. **Loan Details**: Amount, Tenure, Purpose.
6. **PAN & Aadhaar**: Verification simulation.
7. **Document Upload**: Proofs, Bank statements.
8. **E-Signature**: Digital canvas.
9. **Review & KFS**: Key Fact Statement, final checks.
10. **Submission**: Server payload construction and processing.

### Navigation Guards & Validation Gates
- `WizardController` intercepts the "Next" action.
- Executes `await trigger(stepRegistry[currentIndex].fields)`.
- If valid -> save to Global Store -> proceed.
- If invalid -> halt and display inline errors.

---

## SECTION 6: STATE MANAGEMENT ARCHITECTURE

### Zustand Architecture
While RHF manages *local form state*, Zustand manages *application metadata* and persistence.

**Store Structure (`ApplicationState`):**
- `formData`: The canonical JSON representation of the application.
- `metadata`: `currentStep`, `highestStepReached`, `draftId`, `isSubmitting`.
- `verificationState`: `panVerified: boolean`, `aadhaarVerified: boolean`.
- `uploadState`: Array of uploaded file references (IDs/URLs).
- `scoringState`: Pre-approval score caching.

### Why Persistent Global State?
In a 10-step form, users will drop off or refresh the page. RHF state is volatile to the component lifecycle. Zustand acts as the intermediary between RHF and LocalStorage, ensuring the application can be reconstructed perfectly on a hard refresh.

---

## SECTION 7: AUTO-SAVE & RESUME ARCHITECTURE

### Persistence Strategy
- **Trigger**: Every successful step navigation triggers an auto-save.
- **LocalStorage TTL**: 72 hours. Stored payload includes a `timestamp`. On app init, if `Date.now() - timestamp > 72h`, the storage is purged.
- **Schema Versioning**: Payload includes `version: "1.0"`. If the frontend schema updates, old drafts are purged to prevent deserialization crashes.

### Encryption Architecture (AES-GCM)
- Sensitive PII (Income, PAN) cannot sit in plaintext LocalStorage.
- We utilize the Web Crypto API.
- **Key**: A random 256-bit key is generated, exported to Base64, and stored in `sessionStorage` (which clears on tab close), while the encrypted payload sits in `localStorage`. This protects against casual XSS attacks accessing local storage directly.
- **Flow**: `JSON.stringify` -> `TextEncoder` -> `crypto.subtle.encrypt` -> Base64 -> LocalStorage.

---

## SECTION 8: PAN & AADHAAR VERIFICATION ARCHITECTURE

### Verification Simulation
Users cannot proceed past Step 6 without verified credentials.

**PAN Flow:**
1. RHF validates the format (Regex) and entity type (4th character: P=Person, C=Company, etc.).
2. User clicks "Verify".
3. Trigger mock API (`Promise` with `setTimeout(1500)`).
4. Sets Zustand state `panVerified = true`.
5. Display green Checkmark Badge.

**Aadhaar Flow:**
1. Format validation (12 digits).
2. (Conceptual) Verhoeff checksum algorithm to prevent obvious typos.
3. User triggers OTP simulation -> "Verify".
4. Sets Zustand state `aadhaarVerified = true`.

---

## SECTION 9: ADDRESS & PIN CODE ARCHITECTURE

### Auto-fill Strategy
- **PIN Code Lookup**: On `onBlur` or when the PIN reaches 6 digits, a static JSON dictionary or mock API is queried.
- **Auto-population**: Automatically uses `setValue` to fill `city`, `state`, and `district`.
- **"Same as Current"**: A checkbox that triggers an effect to deep-copy `currentAddress` fields into `permanentAddress` fields, making them `disabled` visually.
- **State Mismatch Detection**: If `permanentAddress.state` differs from `currentAddress.state`, specific compliance flags are raised for KYC proof requirements.

---

## SECTION 10: FILE UPLOAD ENGINEERING

### Production-Grade Upload Subsystem
- **React Dropzone**: Implemented for drag-and-drop support.
- **Pre-Validation**: File MIME type (`image/jpeg`, `application/pdf`) and size (Max 5MB) are validated *before* memory ingestion using Dropzone's native `accept` and `maxSize` props.
- **Preview Generation**: `URL.createObjectURL(file)` is used for instant UI feedback. URLs are revoked on unmount.
- **Compression**: Images are processed via canvas extraction to reduce size before XHR transmission.
- **Progress Simulation**: Simulated via `setInterval` updating an uploading state, mimicking XHR `onUploadProgress`.
- **Persistence**: Upon successful mock upload, a unique `fileId` is saved to Zustand. On refresh, the form knows the file is already staged on the server.

---

## SECTION 11: E-SIGNATURE ARCHITECTURE

### Implementation Details
- **Component**: React Signature Canvas.
- **Support**: Bound to both mouse events and touch events. CSS `touch-action: none` applied to prevent viewport scrolling while signing on mobile.
- **Validation**: Minimum stroke count validation ensures the user didn't just click once accidentally.
- **Storage**: User clicks "Save" -> Canvas exports to Base64 PNG -> Displayed in the Step 9 Review Summary -> Ultimately converted to Blob for final form submission.

---

## SECTION 12: PROGRESSIVE DISCLOSURE

### Conditional Rendering Architecture
To prevent cognitive overload, fields are revealed progressively.
- **Strategy**: Use `useWatch` to monitor trigger fields.
- **Example**: If `employmentType === 'SALARIED'`, reveal `employerName` and `monthlyIncome`. If `SELF_EMPLOYED`, reveal `businessName` and `gstNumber`.
- **UX**: Wrapped in Framer Motion `<AnimatePresence>` for smooth height transitions, preventing jarring layout shifts.
- **Error Visibility**: Errors are only shown `onBlur` or after the first submission attempt to prevent premature shouting at the user.

---

## SECTION 13: TAILWIND ARCHITECTURE

### Scalable Styling System
- **Mobile-First**: Design assumes 320px viewport baseline. All grid/flex definitions start stacked (`flex-col`) and break to `md:flex-row`.
- **Accessibility Modifiers**: Extensive use of `focus-visible:ring-2 focus-visible:ring-brand-500` to support keyboard navigation without compromising mouse aesthetics.
- **Contextual Modifiers**: Use `peer`, `peer-invalid`, `peer-focus`, and `group-hover` for advanced UI patterns like floating labels and contextual help text icons.

---

## SECTION 14: RBI DIGITAL LENDING COMPLIANCE

### Regulatory Architecture
- **Data Minimality**: Only asking for data strictly required for the selected loan type.
- **Explicit Consent**: Checkboxes for CIBIL fetch and terms *cannot* be pre-checked.
- **Key Fact Statement (KFS)**: Step 9 is entirely dedicated to the KFS. It explicitly renders:
  - Total Loan Amount
  - Annualized Percentage Rate (APR)
  - EMI details
  - Processing Fees
  - Total Borrowing Cost
- **Disclosures**: Cooling-off period rights and RBI Ombudsman escalation links are permanently visible in the footer of Step 9 and 10.

---

## SECTION 15: ACCESSIBILITY ARCHITECTURE

### WCAG Compliance Strategy
- **Focus Management**: Upon step transition, focus is programmatically shifted to the step's main `<h1>` header to orient screen readers.
- **Labels**: Every input is mapped with `htmlFor` matching the input's `id`.
- **Live Regions**: Validation errors and verification success states (like Aadhaar validation) use `aria-live="polite"` or `role="alert"`.
- **Keyboard**: Full tab-index flow. Dropzones are keyboard operable via React Dropzone's native bindings.

---

## SECTION 16: PRE-APPROVAL SCORING ENGINE

### Calculation Engine
A deterministic, client-side simulation engine executed at Step 9.
- **Factors Analyzed**: Age (must be 21-60), FOIR (Income vs EMI), Employment Stability, Mock CIBIL (randomized based on demographic hints for simulation).
- **Risk Tiers**:
  - `Low Risk`: Pre-Approved (FOIR < 40%, Salaried).
  - `Medium Risk`: Manual Review Required (FOIR 40-55%, Self-Employed).
  - `High Risk`: Rejected (Age < 21 or FOIR > 55%).
- **Outcome**: Dictates the final submission routing and UI messaging.

---

## SECTION 17: PROJECT STRUCTURE

```text
src/
├── components/
│   ├── ui/               # Reusable Tailwind components (Inputs, Buttons, Cards)
│   ├── form/             # RHF wrappers (Controlled Input, Select, FileUpload)
│   └── wizard/           # Wizard container, Progress Bar, Navigation
├── features/
│   └── loan-application/
│       ├── steps/        # Step components (e.g., AddressStep.tsx)
│       ├── schemas/      # Zod validation schemas
│       ├── registry/     # stepRegistry.ts
│       └── scoring/      # Pre-approval logic engine
├── store/
│   ├── applicationStore.ts # Zustand global state
│   └── storage/          # AES encryption & LocalStorage wrappers
├── services/
│   ├── api/              # Mock API services (PAN, Aadhaar)
│   └── crypto/           # Web Crypto API abstractions
├── hooks/
│   ├── useFormNavigation.ts
│   └── useAutoSave.ts
├── utils/
│   ├── validators.ts     # Verhoeff algorithms, regexes
│   └── formatters.ts     # Currency, PIN code formatting
├── types/
│   └── models.d.ts       # TypeScript core interfaces
└── cypress/
    └── e2e/              # 15+ comprehensive E2E specs
```

---

## SECTION 18: CYPRESS TESTING ARCHITECTURE

### Testing Strategy (Page Object Model)
Minimum 15 E2E Scenarios:
1. **Personal Loan Happy Path**: Full 10 steps to Pre-Approved.
2. **Home Loan Happy Path**: Specific conditional fields validation.
3. **Business Loan Happy Path**: GST conditional validation.
4. **Invalid PAN**: Validates regex rejection and API failure simulation.
5. **Invalid Aadhaar**: Validates length and checksum failure.
6. **Missing Income**: Tests Zod minimum value validation.
7. **Missing GST**: Cross-step conditional validation failure test.
8. **Missing Documents**: Tests Dropzone required state.
9. **Missing Signature**: Validates canvas stroke count enforcement.
10. **Eligibility Failure**: Tests FOIR > 55% routing to Rejection.
11. **Auto-Save Recovery**: Simulates page reload and draft resumption.
12. **File Upload**: Intercepts upload mock and verifies state.
13. **Keyboard Navigation**: Tab-only traversal through a step.
14. **Browser Back Navigation**: Validates state stability when using browser arrows.
15. **Network Failure**: Mocks 500 API error on final submission to test error handling.

---

## SECTION 19: INDUSTRY LESSONS APPLIED

### Real-World Architectural Inspirations
- **CRED Drop-off Reduction**: CRED proved that massive forms succeed when broken into micro-interactions. We apply this via the 10-step Wizard, ensuring no single screen contains more than 5-7 cognitive tasks, and utilizing Framer Motion for buttery-smooth transitions.
- **Razorpay Accessibility**: Inspired by Razorpay's checkout, we mandate strict `focus-visible` outlines and keyboard operability, recognizing that many enterprise/B2B users navigate forms via keyboard out of habit.
- **PhonePe State Persistence**: Drawing from mobile wallet architectures, we implement robust, encrypted local storage with strict TTLs to handle network drops and accidental app closures, ensuring users never lose data mid-application without sacrificing PII security.
