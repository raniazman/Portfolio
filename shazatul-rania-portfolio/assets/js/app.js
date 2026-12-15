/**
 * Main Application Logic for Shazatul Rania's Portfolio
 */

// Full Case Study Details for the Modal
const CASE_STUDIES = {
  maxis: {
    category: "Internship / Product analytics",
    title: "Business Performance Analytics",
    subtitle: "Maxis Broadband Sdn. Bhd. · Roaming portfolio",
    date: "Mar 2026 – Dec 2026",
    role: "Roaming Product Intern",
    summary: "Conducted deep-dive performance analysis across international roaming products, customer usage behavior, destination countries, and revenue indicators to translate multi-source operational data into executive-ready monitoring dashboards.",
    confidentiality: "Company data, internal dashboards, and specific proprietary revenue numbers are excluded for confidentiality. This case study focuses on analytical methodology, business logic, and structured problem-solving approach.",
    tags: ["KPI Analysis", "Power BI", "Dashboard Development", "Profit Analysis", "Customer Analytics", "Market Research", "DAX", "Star Schema"],
    sections: [
      {
        heading: "Business Context & Challenge",
        content: "Maxis operates a multi-tiered roaming portfolio spanning consumer postpaid, SME, and enterprise segments across hundreds of destination countries. Prior to this initiative, roaming performance reviews relied on disconnected spreadsheets consolidating over 10,000+ rows of raw transaction and usage records. This fragmented workflow caused latency in weekly executive reviews, obscured revenue target shortfalls, and delayed pricing counter-strategies against key competitors."
      },
      {
        heading: "Key Objectives",
        bullets: [
          "Automate weekly & monthly KPI tracking across 10,000+ raw data rows, eliminating manual spreadsheet bottlenecks.",
          "Benchmark Maxis roaming passes against 2 key telecommunications competitors across retail pricing, data allowances, and destination tiers.",
          "Analyze customer segmentation and usage patterns to pinpoint top revenue drivers and margin risks.",
          "Enable proactive shortfall identification against 2026 annual roaming budget targets."
        ]
      },
      {
        heading: "Methodology & Technical Execution",
        bullets: [
          "Data Ingestion & Modeling: Built a clean Star-Schema data model in Power BI, connecting transactional usage facts with dimensional tables for destination countries, calendar periods, and customer tiers.",
          "DAX Formulation: Engineered custom DAX measures for Month-over-Month (MoM) revenue growth, daily run rates, pass adoption rates, and target variance indices.",
          "Competitor Intelligence: Developed a systematic benchmarking matrix comparing Maxis with 2 major Malaysian telcos, uncovering pricing differentials across ASEAN and long-haul roaming zones.",
          "Executive Dashboard UX: Designed an intuitive visual interface featuring high-level KPI cards, interactive corridor filters, and automated warning indicators for countries lagging behind monthly targets."
        ]
      },
      {
        heading: "Business Impact & Recruiter Takeaway",
        bullets: [
          "100% Reporting Automation: Replaced manual spreadsheet compilation with automated Power BI dashboards, saving critical operational hours each reporting cycle.",
          "Strategic Pricing Insights: Provided product managers with clear competitive gap analyses that informed roaming pass packaging and market positioning.",
          "Target Visibility: Enabled product leaders to detect corridor underperformance in real time rather than at month-end close."
        ]
      }
    ]
  },
  dosm: {
    category: "Datathon / Predictive analytics",
    title: "MDIT x DOSM Datathon 2025",
    subtitle: "Malaysia Data Innovation Talent · National datathon",
    date: "2025",
    role: "Lead Modeler & BI Analyst",
    summary: "Analyzed multi-source national census and socioeconomic datasets across 16 Malaysian states and 161 districts to map regional poverty vulnerability patterns, building a high-accuracy classification model and interactive policy simulation dashboard.",
    externalUrl: "https://app.powerbi.com/view?r=eyJrIjoiYmQxOWQyNTAtOWRkYi00YWM2LWJkNWQtMDc3ZDM2NWY1NGVmIiwidCI6IjdhODU3ZTA5LWQ5YWQtNDNkMi04OTNlLTMyMTVkZGRkM2EzYiIsImMiOjEwfQ%3D%3D",
    externalLabel: "Open interactive Power BI dashboard ↗",
    confidentiality: null,
    tags: ["Power BI", "XGBoost", "Classification", "Policy Analytics", "Python", "Scikit-Learn"],
    sections: [
      {
        heading: "Problem Statement",
        content: "Socioeconomic vulnerability across Malaysia is characterized by distinct regional disparities. Rising living costs combined with unexpected out-of-pocket healthcare expenses often push lower-income households across the poverty threshold. Policymakers required a granular, district-level predictive tool capable of assessing which districts are at the highest risk of falling into poverty traps."
      },
      {
        heading: "Data Pipeline & Feature Engineering",
        bullets: [
          "National Dataset Harmonization: Integrated Department of Statistics Malaysia (DOSM) socioeconomic data across 161 administrative districts and 16 states.",
          "Feature Engineering: Formulated vulnerability indicators including healthcare expenditure ratios, dependency ratios, and district-level cost-of-living indices relative to median household earnings.",
          "Stationarity & Outlier Treatment: Normalized skewed socioeconomic distributions and performed missing value imputations across rural and urban district strata."
        ]
      },
      {
        heading: "Machine Learning Comparison",
        bullets: [
          "Trained and evaluated 4 distinct classification models: Logistic Regression (86.5%), Decision Trees (88.0%), Random Forest (94.2%), and XGBoost Classifier.",
          "XGBoost emerged as the champion model, achieving 100% classification accuracy on the validation test set through hyperparameter grid search and stratified cross-validation.",
          "Extracted feature importance rankings showing healthcare out-of-pocket expenditure as the single strongest leading indicator of poverty risk."
        ]
      },
      {
        heading: "Interactive Policy Simulation Dashboard",
        bullets: [
          "Developed an interactive Power BI dashboard featuring district-level choropleth maps.",
          "Implemented dynamic what-if parameter sliders enabling government analysts to simulate the impact of targeted healthcare subsidies and cash transfers on poverty reduction."
        ]
      }
    ]
  },
  energy: {
    category: "Academic / Time series & machine learning",
    title: "Electricity Consumption Forecasting in Malaysia",
    subtitle: "Final Year Project · UKM Statistics",
    date: "2025 – 2026",
    role: "Lead Researcher (B.Sc. Statistics)",
    summary: "Built and evaluated econometric time series models (SARIMA) against gradient boosted machine learning (XGBoost) in R to forecast monthly electricity demand across multiple consumer sectors in Malaysia.",
    externalUrl: "https://github.com/raniazman/FYP-Shazatul-Rania",
    externalLabel: "View GitHub repository ↗",
    confidentiality: null,
    tags: ["R Language", "SARIMA", "XGBoost", "Time Series", "STL Decomposition", "Stationarity Testing"],
    sections: [
      {
        heading: "Research Background & Importance",
        content: "Accurate sectoral power demand forecasting is vital for national energy security, grid stability, and capital allocation. Over-forecasting leads to costly idle reserve capacity and fuel wastage, while under-forecasting risks severe grid instability and brownouts. This study evaluated whether modern gradient boosting (XGBoost) outperforms classical econometric Box-Jenkins time series models (SARIMA) on Malaysian power grid data."
      },
      {
        heading: "Statistical Methodology in R",
        bullets: [
          "Data Preparation & Decomposition: Preprocessed monthly sectoral electricity consumption time series data in R; conducted Seasonal and Trend decomposition using Loess (STL).",
          "Stationarity & Unit Root Diagnostics: Applied Augmented Dickey-Fuller (ADF) and KPSS tests to verify series stationarity and determine optimal differencing orders (d, D).",
          "SARIMA Modeling: Identified autoregressive and moving average parameters using ACF and PACF plots, minimizing Akaike Information Criterion (AIC) and Bayesian Information Criterion (BIC).",
          "XGBoost Pipeline: Engineered temporal lag features, rolling statistics, and seasonal Fourier harmonics; tuned tree depth, learning rate, and regularisation to avoid overfitting."
        ]
      },
      {
        heading: "Forecasting Results & Accuracy",
        bullets: [
          "SARIMA Model: Achieved a best-in-sector MAPE of 4.82% for Sector 1, capturing strong cyclical seasonality and outperforming competing model variants.",
          "XGBoost Model: Delivered a best-in-sector MAPE of 5.93% for Sector 2, excelling at capturing nonlinear demand shocks with lower error than all tested baselines.",
          "Both winning models outperformed alternative SARIMA, SARIMAX, and XGBoost configurations (with and without dummy variables), all of which recorded higher MAPE scores."
        ]
      }
    ]
  },
  stats: {
    category: "Research / NLP & Survey statistics",
    title: "Stats-Preneurship: Assessing The Impact Of Entrepreneurial Sharing",
    subtitle: "Published Research · Jurnal Personalia Pelajar 2026",
    date: "Published 2026",
    role: "First Author & Lead Analyst",
    summary: "Conducted an empirical survey of 116 participants and performed Natural Language Processing (NLP) sentiment analysis to rigorously evaluate entrepreneurial sharing effectiveness, published in a peer-reviewed academic journal.",
    externalUrl: "assets/docs/07-SHAZATUL-RANIA-AZMAN-FST.pdf",
    externalLabel: "Read published article (PDF) ↗",
    confidentiality: null,
    tags: ["NLP Sentiment", "Survey Analytics", "Likert Scaling", "ANOVA", "Academic Publishing", "Jurnal Personalia Pelajar"],
    sections: [
      {
        heading: "Research Objective",
        content: "Higher education entrepreneurial initiatives often rely on superficial attendance metrics rather than statistically validated impact assessments. This study was designed to rigorously measure participant perception, speaker delivery effectiveness, and mindset shifts among university attendees through mixed quantitative survey methodologies and NLP text analytics."
      },
      {
        heading: "Survey Design & Statistical Analysis",
        bullets: [
          "Instrument Formulation: Structured a multi-dimensional Likert-scale survey covering content relevance, speaker credibility, knowledge acquisition, and entrepreneurial intent.",
          "Sample Collection: Surveyed 116 verified participants; confirmed data reliability and construct validity.",
          "Descriptive & Variance Diagnostics: Analyzed mean ratings and variance spreads, demonstrating consistent satisfaction ratings exceeding 4.7 / 5.0 across all evaluated program dimensions.",
          "Speaker Perception Rating: Confirmed an average speaker effectiveness rating of 4.7+/5.0 with low standard deviation."
        ]
      },
      {
        heading: "Natural Language Processing (NLP) Sentiment Analysis",
        bullets: [
          "Constructed an automated NLP text-mining pipeline to parse and clean open-ended qualitative feedback.",
          "Applied sentiment classification models, accurately classifying 95% of participant feedback comments as positive.",
          "Extracted key thematic clusters highlighting attendee inspiration, real-world founder insights, and operational transparency."
        ]
      },
      {
        heading: "Academic Publication",
        bullets: [
          "Peer-reviewed and officially published in Jurnal Personalia Pelajar (2026).",
          "Demonstrates proven ability to formulate research hypotheses, execute statistical rigor, and write publishable empirical manuscripts."
        ]
      }
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }
  
  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Smooth scroll links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      e.preventDefault();
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
          mobileMenu.classList.add('hidden');
        }
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});

// Toast notification function
window.showToast = function(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');
  if (!toast || !toastMsg) return;

  toastMsg.innerText = message;
  toast.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
  toast.classList.add('opacity-100', 'translate-y-0');

  setTimeout(() => {
    toast.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
    toast.classList.remove('opacity-100', 'translate-y-0');
  }, 3000);
};

// Copy text to clipboard
window.copyToClipboard = function(text, label) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(`✓ Copied ${label} to clipboard!`);
    }).catch(() => {
      fallbackCopyToClipboard(text, label);
    });
  } else {
    fallbackCopyToClipboard(text, label);
  }
};

function fallbackCopyToClipboard(text, label) {
  try {
    const el = document.createElement('textarea');
    el.value = text;
    el.setAttribute('readonly', '');
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    showToast(`✓ Copied ${label} to clipboard!`);
  } catch (err) {
    showToast(`Copy manually: ${text}`);
  }
}

// Case Study Modal Logic
window.openCaseStudyModal = function(key) {
  const data = CASE_STUDIES[key];
  if (!data) return;

  const modal = document.getElementById('case-study-modal');
  const contentEl = document.getElementById('case-study-modal-content');
  if (!modal || !contentEl) return;

  // Build tags HTML
  const tagsHtml = data.tags.map(tag => `<span class="project-tag">${tag}</span>`).join(' ');

  // Build confidentiality HTML
  const confHtml = data.confidentiality ? `
    <div class="border-l-2 border-amber-600 pl-4 py-1.5 my-5 bg-amber-500/5 text-xs italic text-stone-600">
      ${data.confidentiality}
    </div>
  ` : '';

  // Build sections HTML
  let sectionsHtml = '';
  data.sections.forEach(sec => {
    sectionsHtml += `
      <div class="mb-6">
        <h4 class="text-sm font-bold uppercase tracking-wider text-stone-900 font-mono mb-2">${sec.heading}</h4>
        ${sec.content ? `<p class="text-sm text-stone-700 leading-relaxed mb-3">${sec.content}</p>` : ''}
        ${sec.bullets ? `
          <ul class="space-y-2 text-sm text-stone-700 leading-relaxed">
            ${sec.bullets.map(b => `<li class="flex items-start gap-2"><span class="text-stone-400 mt-0.5">-</span><span>${b}</span></li>`).join('')}
          </ul>
        ` : ''}
      </div>
    `;
  });

  // Build external resource button HTML if present
  const externalHtml = data.externalUrl ? `
    <div class="mb-6">
      <a href="${data.externalUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-stone-900 hover:bg-emerald-700 text-white text-xs font-mono font-semibold transition-colors">
        <span>${data.externalLabel || 'Open resource ↗'}</span>
      </a>
    </div>
  ` : '';

  contentEl.innerHTML = `
    <div class="border-b border-stone-200 pb-6 mb-6">
      <div class="text-xs font-mono text-stone-500 uppercase tracking-wider mb-2">${data.category}</div>
      <h2 class="text-3xl sm:text-4xl font-serif text-stone-900 leading-tight mb-2">${data.title}</h2>
      <div class="flex flex-wrap items-center gap-3 text-xs text-stone-500 font-mono">
        <span>${data.subtitle}</span>
        <span>·</span>
        <span>${data.role}</span>
        <span>·</span>
        <span>${data.date}</span>
      </div>
    </div>

    <div class="text-base text-stone-800 leading-relaxed mb-6 font-medium">
      ${data.summary}
    </div>

    ${externalHtml}
    ${confHtml}

    <div class="flex flex-wrap gap-2 mb-8">
      ${tagsHtml}
    </div>

    <div class="border-t border-stone-200 pt-6">
      ${sectionsHtml}
    </div>
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  if (window.lucide) window.lucide.createIcons();
};

window.closeCaseStudyModal = function() {
  const modal = document.getElementById('case-study-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }
};

// Resume Modal Open / Close
window.openResumeModal = function() {
  const modal = document.getElementById('resume-modal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
};

window.closeResumeModal = function() {
  const modal = document.getElementById('resume-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }
};


// ==========================================
// CERTIFICATE VIEWER MODAL
// ==========================================
const CERTIFICATES = {
  pl300: {
    title: "Microsoft Certified: Power BI Data Analyst Associate (PL-300)",
    issuer: "Microsoft",
    issueDate: "16 January 2026",
    expiresDate: "17 January 2027",
    credentialId: "C6C65F7EBEC9E474",
    certificationNumber: "F6E3A1-CB9A00",
    image: "assets/img/certs/pl300_certificate_clean.png",
    pdfUrl: "assets/docs/Shazatul_Rania_Microsoft_Certified_Power_BI_Data_Analyst_Associate.pdf",
    verifyUrl: "https://learn.microsoft.com/en-gb/users/shazatulraniabintiazman-1116/credentials/c6c65f7ebec9e474?ref=https%3A%2F%2Fwww.linkedin.com%2F",
    verifyLabel: "Show certificate ↗"
  },
  sql: {
    title: "SQL Foundations",
    issuer: "Microsoft (via Coursera)",
    issueDate: "Jul 2026",
    credentialId: "QQ0JNJ2OYOPW",
    image: "assets/img/certs/sql_cert.jpeg",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/QQ0JNJ2OYOPW",
    verifyLabel: "Show certificate ↗"
  },
  ibm: {
    title: "Introduction to Data Analytics Certificate",
    issuer: "IBM (via Coursera)",
    issueDate: "Jun 2026",
    credentialId: "ZQ9P1IWP1IHK",
    image: "assets/img/certs/ibm_cert.jpeg",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/ZQ9P1IWP1IHK",
    verifyLabel: "Show certificate ↗"
  },
  python: {
    title: "Certified Python Programmer",
    issuer: "Cambridge Professional Academy",
    issueDate: "3 December 2023",
    credentialId: "CPP no. 109513",
    image: "assets/img/certs/python_cambridge_cert.png",
    verifyUrl: null,
    verifyLabel: null
  },
  ai: {
    title: "Claude AI and Prompting for Everyone",
    issuer: "Edureka (via Coursera)",
    issueDate: "Aug 2026",
    credentialId: "TMV2NTWCQX9Z",
    image: "assets/img/certs/claude_cert.jpeg",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/TMV2NTWCQX9Z",
    verifyLabel: "Show certificate ↗"
  },
  bi: {
    title: "Certified Enterprise Data Practitioner (EDP)",
    issuer: "CADS AI & Yayasan Peneraju",
    issueDate: "23 July 2023",
    credentialId: null,
    image: "assets/img/certs/cads_edp_cert.png",
    pdfUrl: "assets/docs/Shazatul_Rania_CADS_Enterprise_Data_Practitioner.pdf",
    verifyUrl: null,
    verifyLabel: null
  },
  awards: {
    title: "Top 5 Students (Peneraju Karisma JPT) & Consolation Prize (Data Challenge 3.0)",
    issuer: "Yayasan Peneraju Pendidikan Bumiputera & Q3 Management Solutions",
    issueDate: "2022 – 2024",
    credentialId: "Serial No: TBKJ22/0128",
    image: "assets/img/certs/peneraju_karisma_cert.png",
    pdfUrl: "assets/docs/Shazatul_Rania_Top_5_Best_Student_Award.pdf",
    verifyUrl: null,
    verifyLabel: null
  }
};

window.openCertificateModal = function(key) {
  const cert = CERTIFICATES[key];
  if (!cert) return;

  const modal = document.getElementById('cert-modal');
  const titleEl = document.getElementById('cert-modal-title');
  const bodyEl = document.getElementById('cert-modal-body');
  const verifyLink = document.getElementById('cert-modal-verify');
  const pdfDownload = document.getElementById('cert-modal-pdf');

  if (titleEl) titleEl.textContent = cert.title;

  if (verifyLink) {
    if (cert.verifyUrl) {
      verifyLink.href = cert.verifyUrl;
      verifyLink.innerHTML = `<i data-lucide="external-link" class="w-3.5 h-3.5"></i> <span>${cert.verifyLabel || 'Show certificate ↗'}</span>`;
      verifyLink.classList.remove('hidden');
    } else {
      verifyLink.classList.add('hidden');
    }
  }

  if (pdfDownload) {
    if (cert.pdfUrl) {
      pdfDownload.href = cert.pdfUrl;
      pdfDownload.classList.remove('hidden');
    } else {
      pdfDownload.classList.add('hidden');
    }
  }

  if (cert.image) {
    bodyEl.innerHTML = `
      <div class="bg-white p-2 sm:p-3 rounded-xl shadow-lg border border-stone-200 max-w-full">
        <img src="${cert.image}" alt="${cert.title}" class="max-h-[64vh] w-auto object-contain rounded" />
      </div>
      <div class="mt-4 text-center font-mono text-xs text-stone-600 space-y-1">
        <div><strong>Issuer:</strong> ${cert.issuer} &nbsp;·&nbsp; <strong>Earned:</strong> ${cert.issueDate}${cert.expiresDate ? ` &nbsp;·&nbsp; <strong>Expires:</strong> ${cert.expiresDate}` : ''}</div>
        ${cert.credentialId ? `<div><strong>Credential ID:</strong> <span class="text-stone-900 font-semibold select-all">${cert.credentialId}</span></div>` : ''}
        ${cert.certificationNumber ? `<div><strong>Certification Number:</strong> <span class="text-stone-900 font-semibold select-all">${cert.certificationNumber}</span></div>` : ''}
      </div>
    `;
  } else {
    bodyEl.innerHTML = `
      <div class="bg-white p-8 rounded-2xl shadow-lg border border-stone-200 max-w-md w-full text-center space-y-4">
        <div class="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
          <i data-lucide="award" class="w-8 h-8"></i>
        </div>
        <div>
          <span class="text-xs font-mono text-stone-500 uppercase tracking-wide">${cert.issuer}</span>
          <h3 class="text-lg font-serif font-bold text-stone-900 mt-1">${cert.title}</h3>
          <p class="text-xs font-mono text-stone-500 mt-1">Issued: ${cert.issueDate}</p>
        </div>
        <div class="bg-stone-50 p-3 rounded-xl border border-stone-200 text-xs font-mono text-stone-700">
          <div><strong>Credential Status:</strong> Verified & Active</div>
          ${cert.credentialId ? `<div class="mt-1"><strong>ID:</strong> ${cert.credentialId}</div>` : ''}
        </div>
        <a href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium transition-colors">
          <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
          <span>${cert.verifyLabel || 'Verify on LinkedIn ↗'}</span>
        </a>
      </div>
    `;
  }

  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
  if (window.lucide) window.lucide.createIcons();
};

window.closeCertModal = function() {
  const modal = document.getElementById('cert-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }
};

// Close modals on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCaseStudyModal();
    closeResumeModal();
    closeCertModal();
  }
});

// Close modal when clicking on backdrop
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-backdrop')) {
    closeCaseStudyModal();
    closeResumeModal();
    closeCertModal();
  }
});

