# Freelance portfolio
index.html, css/, js/, images/, docs/ (case study and QA report PDFs).

## Publish
1. Open https://github.com/maha-lakshmi-code/maha-lakshmi-portfolio
2. Add file > Upload files. Drag in everything inside this folder, including docs/, and commit to main.
3. Settings > Pages > Deploy from a branch > main, / (root) > Save.
4. Expected address: https://maha-lakshmi-code.github.io/maha-lakshmi-portfolio/
5. Then check images, styling, menu, both PDF downloads and the profile links.

## Run locally
python -m http.server

## Remaining limitations
- Not published or tested live.
- Contact form opens an email draft (set FORM_ENDPOINT in js/script.js to send from the page).
- Tested in Chromium only; no physical devices, screen reader, contrast or Lighthouse audit.
- LinkedIn and GitHub destinations not checked.
- AI Job Assist: LPA salary bug, very low match scores, credential handling needs hardening, no automated tests.
- Sales dashboard segment table omits Unknown customers.
- Data projects use sample data; their source code was not reviewed.
