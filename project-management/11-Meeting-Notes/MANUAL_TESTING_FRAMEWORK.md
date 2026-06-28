# ORION PREVIEW STUDIO — STRUCTURED MANUAL TESTING FRAMEWORK

**Document Classification**: Manual Quality Assurance Protocol  
**Scope**: Governance for Human Reviewers, Manual Test Plans, and Evidence Collection  

---

## 1. Manual Test Plan Structure

Reviewers can create structured manual test plans for complex user flows, exploratory QA, and visual inspection. Every test case consists of the following attributes:

* **Scenario Title**: Descriptive title of the user flow under test (e.g., "User Onboarding & Organization Setup").
* **Target Environment**: Localhost, Staging, Preview URL, or Production.
* **Pre-conditions**: Account state, permissions, or mock data required prior to execution.
* **Test Steps**: Sequential action instructions to be performed by the reviewer.
* **Expected Result**: Clear description of desired visual and functional outcome.
* **Actual Result**: Observed behavior during manual execution.
* **Execution Status**: `PASS`, `FAIL`, `BLOCKED`, `SKIPPED`.
* **Severity (if failed)**: `Critical`, `High`, `Medium`, `Low`.
* **Evidence Collection**: Screenshot URLs, screen recordings, DOM snippets, or console log logs.
* **Sign-off**: Reviewer ID, QA Lead approval, and timestamp.

---

## 2. Severity Classification Matrix

| Severity Level | Impact Definition | Release Action |
| :--- | :--- | :--- |
| **Critical** | System crash, authentication lockout, data loss, payment failure, severe security flaw. | **Immediate Release Blocker**. Zero exceptions. |
| **High** | Core feature broken without workaround, severe visual layout corruption, accessibility blocker. | **Release Blocker**. Requires fix before certification. |
| **Medium** | Non-core feature defect, minor layout misalignment, secondary browser inconsistency. | Conditional approval permitted with tracked issue log. |
| **Low** | Cosmetic typo, minor color discrepancy, non-disruptive animation timing tweak. | Backlog item for future release cycle. |
