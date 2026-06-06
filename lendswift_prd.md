# LendSwift Digital Lending Platform - Business Requirements Specification

## PROJECT CONTEXT
LendSwift is an RBI-registered Non-Banking Financial Company (NBFC) operating as a digital lending platform serving users in tier-2 and tier-3 Indian cities. Most users access the platform through smartphones. Network quality is unreliable, with average 4G performance around 8 Mbps and occasional degradation to very slow connections. The platform currently offers three loan products:

* **Personal Loan**: maximum INR 10 lakh
* **Home Loan**: maximum INR 1 crore
* **Business Loan**: maximum INR 50 lakh

The existing application process is underperforming and must be rebuilt from scratch.

## CURRENT PERFORMANCE METRICS
* Application completion rate: 55%
* Average completion time: 22 minutes
* Mobile completion rate: 38%
* Auto-save recovery rate: 0% (feature absent)
* Accessibility score: 34/100
* End-to-end test coverage: 0 journeys
* Validation errors reported monthly: 340
* Document upload failure rate: 28%

## TARGET PERFORMANCE METRICS
* Application completion rate: 85%
* Average completion time: 12 minutes
* Mobile completion rate: 80%
* Auto-save recovery rate: 95%
* Accessibility score: 90+ out of 100
* End-to-end test coverage: at least 15 user journeys
* Validation errors: fewer than 20 per month
* Document upload failure rate: less than 3%

## PRIMARY OBJECTIVE
Design and implement a production-quality multi-step loan application system that maximizes completion rates, minimizes user frustration, performs reliably on weak mobile networks, supports complex conditional business rules, provides excellent accessibility, and securely handles personally identifiable information.

---

## MULTI-STEP APPLICATION FLOW

### STEP 1 – LOAN TYPE SELECTION AND BASIC INFORMATION
**Fields:**
* **Loan Type**: Required radio selection (Personal Loan, Home Loan, Business Loan). Controls behavior in later steps.
* **Loan Amount**: Required numeric input. Display currency formatting. Minimum amount: INR 50,000. Maximum depends on selected loan type (Personal: 10L, Home: 1Cr, Business: 50L).
* **Loan Tenure**: Required dropdown. Available ranges depend on loan type (Personal: 12–60 months, Home: 60–360 months, Business: 12–120 months).
* **Loan Purpose**: Required dropdown. Available options change according to selected loan type.
* **Referral Code**: Optional text input. If supplied, must be alphanumeric. Length must be between 6 and 10 characters.

### STEP 2 – PERSONAL INFORMATION
**Fields:**
* **Full Name**: Required. Minimum 2 chars, maximum 100 chars. No special characters except spaces and periods. Must match PAN identity format requirements.
* **Date of Birth**: Required. Applicant age must be between 21 and 65 years.
* **Gender**: Required radio selection (Male, Female, Other).
* **Marital Status**: Required dropdown.
* **Father's Name**: Required. Same validation rules as Full Name.
* **Mother's Name**: Required. Same validation rules as Full Name.
* **Email Address**: Required. Must follow valid email format. Email verification simulation required.
* **Primary Mobile Number**: Required. Must contain exactly 10 digits. Must begin with digits 6, 7, 8, or 9. OTP verification simulation required.
* **Alternate Mobile Number**: Optional. If supplied, must differ from primary number.

### STEP 3 – IDENTITY VERIFICATION (KYC)
**Fields:**
* **PAN Number**: Required. Masked input. Must follow pattern AAAAA9999A. Additional character validation required. Verification simulation with approximately 1.5 second delay.
* **Aadhaar Number**: Required. Masked input. Display only last four digits after entry. Must contain 12 digits. Must pass checksum validation. Verification simulation with approximately 1.5 second delay.
* **Aadhaar Consent**: Mandatory checkbox. User cannot proceed without explicit consent.
* **Voter ID**: Optional. If supplied, must contain 3 letters followed by 7 digits.
* **Passport Number**: Optional. If supplied, must contain 1 letter followed by 7 digits. Display conditionally for high-value home loan scenarios.

### STEP 4 – ADDRESS INFORMATION
**Fields:**
* **Current Address Line 1**: Required. Minimum 5 chars, maximum 200 chars.
* **Current Address Line 2**: Optional.
* **PIN Code**: Required. 6-digit input. Triggers location lookup simulation.
* **City**: Auto-populated from PIN code. Editable. Required.
* **State**: Auto-populated from PIN code. Editable. Required. Must remain consistent with PIN lookup logic.
* **Residence Type**: Required dropdown (Owned, Rented, Company Provided, Family Owned).
* **Rent Amount**: Visible only when residence type is Rented.
* **Years at Current Address**: Required. Range 0–50.
* **Previous Address Section**: Display when years at current address is less than 1.
* **Same As Permanent Address**: Checkbox.
* **Permanent Address Block**: Hidden when checkbox selected. Required when checkbox not selected.

### STEP 5 – EMPLOYMENT AND INCOME DETAILS
**Fields:**
* **Employment Type**: Required radio selection (Salaried, Self-Employed, Business Owner).

**SALARIED SUB-FORM:**
* **Company Name**: Required. Autocomplete enabled.
* **Designation**: Required.
* **Monthly Net Salary**: Required. Minimum INR 15,000.
* **Years of Experience**: Required. Range 0–50.

**SELF-EMPLOYED SUB-FORM:**
* **Business Name**: Required.
* **Business Type**: Required.
* **Annual Turnover**: Required. Minimum INR 3 lakh.
* **Years in Business**: Required. Minimum 2 years.
* **Monthly Income**: Required.
* **Office Address**: Required.

**BUSINESS OWNER SUB-FORM:**
* **Business Name**: Required.
* **Business Type**: Required.
* **Annual Turnover**: Required. Minimum INR 3 lakh.
* **Years in Business**: Required. Minimum 2 years.
* **GST Number**: Required. Must contain 15 characters. Format validation required.
* **Office Address**: Required.

### STEP 6 – CO-APPLICANT AND GUARANTOR
**Display Rules:**
* **Personal Loan**: Display when amount exceeds INR 5 lakh.
* **Home Loan**: Always display.
* **Business Loan**: Display when amount exceeds INR 20 lakh.

**Fields:**
* **Co-Applicant Name**: Required when step active.
* **Relationship**: Required (Spouse, Parent, Sibling, Business Partner).
* **Co-Applicant PAN**: Same validation as primary PAN.
* **Co-Applicant Income**: Required.
* **Consent**: Required.
* **Signature**: Required.
* *User cannot proceed until all mandatory fields and consent requirements are satisfied.*

### STEP 7 – DOCUMENT UPLOAD AND E-SIGNATURE
**Requirements (Dynamically update according to loan type and employment type):**
* **PAN Card Copy**: Required for all applicants. PDF, JPG, PNG. Maximum 5 MB.
* **Aadhaar Front Copy**: Required. PDF, JPG, PNG. Maximum 5 MB.
* **Aadhaar Back Copy**: Required. PDF, JPG, PNG. Maximum 5 MB.
* **Salary Slips (Last 3 Months)**: Required for salaried applicants. PDF. Maximum 5 MB each.
* **Bank Statements (Last 6 Months)**: Required for all applicants. PDF. Maximum 10 MB.
* **Income Tax Returns (Last 2 Years)**: Required for self-employed and business owners. PDF. Maximum 5 MB each.
* **Property Documents**: Required for home loans. PDF. Maximum 10 MB.
* **Business Registration Certificate**: Required for business loans. PDF. Maximum 5 MB.
* **GST Returns (Last 4 Quarters)**: Required for business loans. PDF. Maximum 5 MB each.
* **Passport Size Photograph**: Required. JPG or PNG. Maximum 2 MB.
* **E-Signature**: Mandatory. Captured using canvas.

### STEP 8 – REVIEW, CONSENT, AND SUBMISSION
Provide a read-only review screen summarizing all information collected from previous steps.

**Requirements:**
* Section-by-section summary.
* Edit button for each section (returns user to relevant step).

**Pre-Approval Summary Card:**
Display: Loan Amount, Loan Tenure, Indicative Interest Rate, Estimated EMI, Total Cost of Borrowing, Processing Fee.

**Mandatory Consent Checkboxes:**
1. Information accuracy confirmation
2. Credit bureau authorization
3. Terms and Conditions acceptance
4. Communication consent

**Submission Rules:**
* Submit button disabled until all required consents are checked and required documents are uploaded.
* Display captured signature for review.

**Submission Result:**
* Success modal.
* Client-generated UUID reference number.
* Optional downloadable PDF summary.

---

## CROSS-STEP BUSINESS DEPENDENCIES

**Loan Type Influences:**
* Employment eligibility, later step behavior, document requirements, conditional visibility logic.

**Business Loan Rules:**
* Applicant must be Business Owner or Self-Employed.

**Home Loan Rules:**
* Co-applicant step always required.

**Loan Amount Influences:**
* Co-applicant step visibility, affordability calculations, EMI calculations.

**Date of Birth Influences:**
* Maximum allowable tenure. Age plus loan tenure must not exceed age 65.

**Marital Status Influences:**
* Co-applicant relationship defaults. Spouse becomes preferred relationship when applicable.

**PAN Verification Influences:**
* PAN document upload requirements.

**Residence Type Influences:**
* Rent amount collection, affordability calculations.

**Employment Type Influences:**
* Entire Step 5 structure, required documentation.

**Monthly Income Influences:**
* EMI affordability validation.

**Co-Applicant Income Influences:**
* Combined affordability calculations.

---

## EMI AFFORDABILITY & CALCULATION

**Affordability Rule:**
Monthly EMI must not exceed 50% of the relevant income used for affordability assessment.

**Standard EMI Formula:**
EMI = P × r × ((1+r)^n / ((1+r)^n - 1))
Where: P = Principal amount, r = Monthly interest rate, n = Number of monthly installments.

---

## PERFORMANCE REQUIREMENTS
* Largest Contentful Paint below 2.5 seconds on 4G.
* Step transition below 200 milliseconds.
* Validation feedback below 100 milliseconds after blur.
* Auto-save write below 50 milliseconds.
* Main bundle below 300 KB gzipped.
* Use lazy loading for step components.
* Sustained memory consumption below 50 MB.
* Prevent memory leaks from previews and uploads.

---

## ACCESSIBILITY REQUIREMENTS (WCAG 2.1 AA)
* Every input must have a properly associated label.
* Placeholder text cannot be the sole label.
* Error messages must use `aria-live` polite behavior.
* Error announcements must use `alert` roles.
* Focus must move to first field when changing steps.
* Entire form must be operable via keyboard (Tab, Shift+Tab, Enter, Space, Arrow Keys).
* Normal text contrast ratio minimum 4.5:1. Large text contrast ratio minimum 3:1.
* Minimum touch target size 44x44 pixels.
* Progress indicator must communicate position to screen readers.
* Upload status changes must be announced through accessible live regions.

---

## DEVICE AND BROWSER SUPPORT
* **Supported Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
* **Responsive Support**: 320px mobile width through 1920px desktop width. Portrait & Landscape. Touch & Mouse input.

---

## SECURITY REQUIREMENTS
**Personally Identifiable Information (PII) includes**: PAN, Aadhaar, Income values, Sensitive financial information.

**Requirements**:
* Mask sensitive values after entry.
* Show only limited visible characters where appropriate.
* Encrypt auto-save data stored in LocalStorage.
* Use AES-256 encryption through Web Crypto API.
* Prevent easy exposure of signature canvas when application loses focus.
* Do not expose PII in production logs.
* Remove sensitive data from memory during cleanup.
* Clear form data on component unmount to reduce stale exposure.

---

## QUALITY ASSURANCE OBJECTIVES
The final system should be designed to pass stress testing, automated evaluation, accessibility audits, validation audits, mobile usability testing, and conditional workflow testing. All business rules, conditional behaviors, document requirements, validation rules, performance constraints, accessibility standards, and security controls described in this specification are mandatory and must be treated as non-optional implementation requirements.
