# Shazatul Rania - Business Intelligence & Data Analyst Portfolio

> Portfolio website for **Shazatul Rania binti Azman** — Business Intelligence Analyst / Data Analyst (Microsoft PL-300 Certified & B.Sc. Hons Statistics, UKM).

---

## Highlights

- **Selected Highlights & Proof Links**: Direct links to the Microsoft Learn PL-300 credential, FYP GitHub repository, interactive MDIT x DOSM Power BI dashboard, and published academic paper PDF.
- **4 Featured Case Studies**: Maxis Broadband (*Business Performance Analytics*), *MDIT x DOSM Datathon 2025*, *Electricity Consumption Forecasting* (SARIMA, SARIMAX, and XGBoost), and *Stats-Preneurship: Impact Assessment* (*Jurnal Personalia Pelajar 2026*).
- **Verified Certifications & Achievements**: Direct verification URLs and multi-page proof PDFs.
- **1-Click Recruiter Actions**: Embedded Resume viewer modal, PDF download, 1-click email/phone copy with toast notifications, WhatsApp, and LinkedIn links.

---

## Local Preview

```bash
cd "C:\Users\User\.gemini\antigravity\scratch\shazatul-rania-portfolio"
python -m http.server 8080
```

Open **`http://localhost:8080`** in your browser.

---

## Static Production Deployment

This site is pure static HTML, CSS, and vanilla JavaScript with zero build step required (`.nojekyll` is included for GitHub Pages).

- **GitHub Pages**: Push this folder to a repository and set **Settings → Pages → Branch: `main` / `/ (root)`**.
- **Netlify / Cloudflare Pages**: Drag and drop the `shazatul-rania-portfolio` folder into the dashboard (publish directory: `/`, no build command).
- **Vercel**: Deploy directly from the project root with framework preset **Other** (no build command, output directory `.`).

---

## Project Structure

```text
shazatul-rania-portfolio/
├── .nojekyll
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── custom.css
    ├── docs/
    │   ├── 07-SHAZATUL-RANIA-AZMAN-FST.pdf
    │   ├── Shazatul_Rania_CADS_Enterprise_Data_Practitioner.pdf
    │   ├── Shazatul_Rania_Cambridge_Python_Programmer.pdf
    │   ├── Shazatul_Rania_Data_Challenge_3_Award.pdf
    │   ├── Shazatul_Rania_Microsoft_Certified_Power_BI_Data_Analyst_Associate.pdf
    │   ├── Shazatul_Rania_Resume.pdf
    │   └── Shazatul_Rania_Top_5_Best_Student_Award.pdf
    ├── img/
    │   ├── shazatul_rania.png
    │   └── certs/
    └── js/
        └── app.js
```
