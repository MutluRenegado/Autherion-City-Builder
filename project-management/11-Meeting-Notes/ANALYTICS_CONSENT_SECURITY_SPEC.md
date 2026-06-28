# ORION PREVIEW STUDIO — ANALYTICS, CONSENT & SECURITY SPECIFICATION

**Document Classification**: Privacy, Analytics & Security Inspection Standard  
**Scope**: Verification Rules for Third-Party Tracking, Consent Mode v2, and Security Headers  

---

## 1. Analytics & Tag Validation Engine

The platform automatically intercepts network requests and DOM objects to detect and validate tag management platforms:

### Supported Platforms
* **Google Tag Manager (GTM)**: Validates container ID (`GTM-XXXXXXX`), dataLayer initialization, and trigger conditions.
* **Google Analytics 4 (GA4)**: Validates measurement ID (`G-XXXXXXXXXX`), pageview events, conversion events, and eCommerce schemas.
* **Ad & Social Pixels**: Meta Pixel (`fbq`), LinkedIn Insight Tag, TikTok Pixel, Pinterest Tag, Google Ads conversion tags.
* **Product Analytics & Heatmaps**: Hotjar, Microsoft Clarity, Segment, Mixpanel, Amplitude.

### Tag Integrity Inspections
- **Duplicate Tag Detection**: Flags multiple container injections resulting in inflated analytics counts.
- **Untriggered / Broken Tags**: Detects container tags that fail to fire due to JavaScript errors or missing triggers.
- **DataLayer Inspection**: Validates custom event objects and e-commerce parameters against schema requirements.

---

## 2. Cookie & Consent Mode v2 Validation

### Consent Mode v2 Integrity Checks
- Verifies implementation of Google Consent Mode v2 signals (`ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization`).
- Tests default state (`denied` prior to user consent) and updated state (`granted` upon interaction).

### Cookie Inspection Matrix
- Categorizes all detected cookies into standard privacy buckets: `Strictly Necessary`, `Performance/Analytics`, `Functional`, `Targeting/Advertising`.
- Audits cookie attributes for security compliance (`Secure` flag present, `HttpOnly` enabled on session tokens, `SameSite=Lax/Strict`).

---

## 3. Security Inspection Standards

- **HTTPS & SSL/TLS Audit**: Verifies valid certificate chain, TLS 1.2/1.3 protocol enforcement, and cipher suite strength.
- **Mixed Content Detection**: Scans for HTTP resources (images, scripts, stylesheets) loaded on HTTPS pages.
- **Security.txt Verification**: Checks for RFC 9116 compliant `/.well-known/security.txt` security contact documentation.
