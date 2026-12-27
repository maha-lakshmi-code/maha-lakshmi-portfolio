# Test report, 27 December 2026
Automated Chromium, local server. Widths: 360, 412, 768, 1366, 1920 px.

Passed at all widths: no horizontal overflow; no broken images; every in-page link has a target; menu link reaches Projects; screenshot preview opens and closes; empty form is blocked; service button preselects the service; valid form runs the email-draft step; no console errors (Google Fonts blocked in the test, so fallback font was used).

Fixed during testing: duplicate screenshot viewer left in the code.

Visually checked: first screen at 360 and 1366 px only.

Not tested: live GitHub Pages site; real phones or other browsers; LinkedIn and GitHub profile pages loading; actual email delivery; Formspree; page speed audit; full accessibility audit.
