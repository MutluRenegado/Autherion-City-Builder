# ORION PREVIEW STUDIO — AUTOMATED TESTING ENGINE SPECIFICATION

**Document Classification**: Automated Testing Standards & Execution Rules  
**Scope**: Technical Specifications for Automated QA, Performance, SEO, and Security Scans  

---

## 1. Core Web Vitals & Performance Benchmarks

The automated testing engine measures performance using standardized synthetic user metrics:

| Metric | Full Name | Target (Good) | Needs Improvement | Poor |
| :--- | :--- | :--- | :--- | :--- |
| **LCP** | Largest Contentful Paint | $\le 2.5\text{s}$ | $2.5\text{s} - 4.0\text{s}$ | $> 4.0\text{s}$ |
| **INP** | Interaction to Next Paint | $\le 200\text{ms}$ | $200\text{ms} - 500\text{ms}$ | $> 500\text{ms}$ |
| **CLS** | Cumulative Layout Shift | $\le 0.10$ | $0.10 - 0.25$ | $> 0.25$ |
| **TTFB** | Time to First Byte | $\le 800\text{ms}$ | $800\text{ms} - 1800\text{ms}$ | $> 1800\text{ms}$ |

---

## 2. Automated SEO & Metadata Rules

1. **Heading Hierarchy**: Exactly one `<h1>` per page. Sequential nesting of `<h2>` through `<h6>` without skipping levels.
2. **Open Graph & Twitter Cards**: Mandatory verification of `og:title`, `og:description`, `og:image`, `og:url`, `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`.
3. **Canonical Tag**: Validation that `<link rel="canonical">` matches the canonical URL structure without trailing slash discrepancies or self-referential query string bugs.
4. **Structured Data**: JSON-LD schema validation against Schema.org types (`WebSite`, `Organization`, `Article`, `Product`, `SoftwareApplication`).

---

## 3. Security & Header Inspection Suite

Automated inspection of HTTP response headers:
- `Content-Security-Policy` (CSP): Ensures no unsafe-inline scripts without nonces/hashes.
- `Strict-Transport-Security` (HSTS): Validates `max-age` set to at least 1 year (31536000s) with `includeSubDomains`.
- `X-Frame-Options` / CSP `frame-ancestors`: Protects against Clickjacking attacks.
- `X-Content-Type-Options`: Must be set to `nosniff`.
- `Permissions-Policy`: Audits restricted access to geolocation, camera, and microphone.
- `Referrer-Policy`: Ensures privacy-safe referrer leakage settings (e.g., `strict-origin-when-cross-origin`).

---

## 4. WCAG 2.2 Accessibility Audits

- **Keyboard Traversal**: 100% of interactive components accessible via `Tab` key in logical reading order.
- **Focus Indicators**: Highly visible focus rings on active elements (`outline: 2px solid var(--accent)`).
- **Contrast Ratios**: Minimum contrast ratio of 4.5:1 for standard body text and 3:1 for large headers (WCAG 2.2 AA).
- **Touch Target Size**: Minimum interactive target area of $44\times 44\text{px}$ on mobile viewports.
