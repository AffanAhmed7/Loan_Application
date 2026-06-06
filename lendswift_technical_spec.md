# LendSwift Digital Lending Platform - Technical Specification & Strict Constraints

## SECTION C1: PROJECT STRUCTURE (MANDATORY)
You MUST follow the exact directory structure provided in the project spec. The automated evaluation system depends on this structure.
- **Do NOT** rename folders.
- **Do NOT** merge layers incorrectly.
- **Do NOT** flatten architecture.
- Each feature step must be isolated in its own module.
- Common/reusable logic must be centralized.

⚠️ *Any structural deviation is a critical error.*

---

## SECTION C2: CODE STANDARDS & CONVENTIONS

### C2.1 ESLint Configuration (STRICT)
Project MUST use:
- `eslint-config-airbnb`
- `eslint-plugin-react-hooks`
- `eslint-plugin-jsx-a11y`
- `eslint-plugin-import`

**Rules**:
- **ZERO** ESLint errors allowed in production code.
- Warnings allowed ONLY for `TODO` comments.
- Must enforce: Hook rules, Import ordering, Accessibility rules.

### C2.2 Component Design Patterns (STRICT ARCHITECTURE RULES)
All reusable form components in `common/` MUST follow:

1. **Compound Component Pattern** (e.g., `Input.Label`, `Input.Field`, `Input.Error`, `Input.HelpText`)
2. **Render Props Pattern** (For file uploads: `FileUpload` must accept a render function and allow custom preview UI)
3. **Forwarded Refs (REQUIRED)**: All input components MUST use `React.forwardRef` (required for React Hook Form integration).
4. **Controlled + Uncontrolled Support**: Every input must support BOTH Controlled (`value`, `onChange`) and Uncontrolled (`register` from React Hook Form).
5. **TypeScript (Bonus/Preferred)**: If used, every component MUST define `Props` interfaces.

### C2.3 Naming Conventions (STRICT)
| Entity | Rule | Example |
|---|---|---|
| Components | PascalCase | `Step1LoanType.jsx` |
| Hooks | camelCase + `use` prefix | `useAutoSave.js` |
| Schemas | camelCase | `step1Schema.js` |
| Utils | camelCase | `validators.js` |
| CSS | Tailwind only | `className="flex gap-4"` |
| State | camelCase | `isStep3Valid` |
| Constants | SCREAMING_SNAKE_CASE | `MAX_FILE_SIZE_MB` |
| Tests | `kebab-case.cy.js` | `personal-flow.cy.js` |
| Branches | `feature/step-N` | `feature/step-3-kyc` |
| Commits | Conventional Commits | `feat(step3): add PAN check` |

### C2.4 Git Workflow (STRICT ENFORCEMENT)
**Required rules**:
- `main` branch must always be deployable.
- Feature branches per step (e.g., `feature/step-1-loan-type`, `feature/auto-save`, `feature/e2e-tests`, `feature/accessibility-audit`).

**Commit Rules**:
- Minimum: 40 commits
- No commit > 500 lines
- Must use Conventional Commits (`feat`, `fix`, `test`, `refactor`, `docs`, `style`, `chore`).

**README MUST include**:
- Project overview
- Setup instructions (`npm install`, `npm run dev`, `npm run test:e2e`)
- Architecture explanation
- Screenshots for each step
- Deployment link (if available)

---

## SECTION C3: CRITICAL IMPLEMENTATION LOGIC

### C3.1 PAN VALIDATION (STRICT RULE)
**Format**: `AAAAA9999A`
- **1–5**: uppercase letters
- **6–9**: digits
- **10**: uppercase letter

**4th character = Entity Type**:
- `P` = Individual, `C` = Company, `H` = HUF, `A` = AOP, `B` = BOI, `G` = Government, `J` = Artificial Juridical Person, `L` = Local Authority, `F` = Firm, `T` = Trust.

**VALIDATION RULES**:
- Personal Loans → ONLY `P` allowed
- Home Loans → ONLY `P` allowed
- Business Loans → `P`, `C`, `F` allowed

### C3.2 AADHAAR VALIDATION (VERHOEFF ALGORITHM)
You MUST implement full **Verhoeff checksum**:
- Required components: multiplication table (`d`), permutation table (`p`), inverse table (`inv`).
- Must validate all 12 digits.
- Final checksum MUST equal `0`.
- *Cannot* use Luhn algorithm.

### C3.3 EMI CALCULATION (STRICT FORMULA)
**Formula**:
`EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)`
Where:
- `P` = principal
- `r` = monthly interest rate (annual / 12 / 100)
- `n` = tenure in months

**Interest Rates**:
- Personal Loan → 10.5%
- Home Loan → 8.5%
- Business Loan → 14%

**Additional Calculations**:
- Total Cost = `(EMI × n) - P`
- Processing Fee = 1% of loan (min = `2000`, max = `25000`)

**Formatting**:
Use Indian number format: `10,50,000` (NOT `1,050,000`).

### C3.4 AUTO-SAVE SYSTEM (CRITICAL FEATURE)
Must implement:
**Hook**: `useAutoSave(formState, interval = 30000)`
- Debounce using `useRef`.
- Reset timer on every form change.
- After timeout: Serialize form state to JSON.

**Encryption**:
- AES-256-GCM via `window.crypto.subtle`.
- Static key allowed (for simulation).

**Storage**:
- `localStorage` key: `lendswift_draft_[loanType]`
- Store metadata: `{ version: "1.0", timestamp: ISOString, step: currentStep, loanType }`

**UX Requirements**:
- Toast: "Draft saved at [time]" (Auto-dismiss: 2 seconds)
- On Page Load: If draft exists AND < 72 hours old, show modal: *"You have a saved application for [Loan Type]. Resume or Start Fresh?"*
  - **Resume**: Decrypt data -> Validate schema -> Restore form + step.
  - **Start Fresh**: Delete storage -> Reset to Step 1.

---

## SECTION C4: IMAGE COMPRESSION (CLIENT-SIDE)
Apply ONLY to images (`JPG`, `PNG`). PDFs must be skipped.

**Algorithm**:
1. Load file via `URL.createObjectURL`.
2. Create `Image` object.
3. Draw on `Canvas` (max width = 1200px, maintain aspect ratio).
4. Export via `canvas.toBlob` (quality = 0.7).

**Optimization Loop**:
- If file > 2MB, reduce quality by `0.1` and repeat until size < 2MB OR quality reaches `0.3`.

**Rules**:
- Must be async (no UI blocking).
- Must NOT apply to PDFs.
- Must replace original file in form state.
- Must show original size vs. compressed size in UI.
