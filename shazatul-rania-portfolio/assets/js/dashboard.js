/**
 * Interactive Live Analytics Sandbox
 * Powered by Chart.js
 * Demonstrating Shazatul Rania's Data Modeling & BI Visualization Acumen
 */

let activeView = 'maxis';
let maxisTrendChart = null;
let maxisCountryChart = null;
let energyForecastChart = null;
let povertyModelChart = null;

// Mock Data derived from Shazatul Rania's real projects
const MAXIS_DATA = {
  all: {
    revenue: 'RM 14.85M',
    targetAchievement: '104.2%',
    growth: '+18.6% YoY',
    topCountry: 'Singapore (34%)',
    months: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    actualRevenue: [1.82, 2.15, 2.40, 2.65, 2.85, 2.98],
    targetRevenue: [1.80, 2.00, 2.30, 2.50, 2.70, 2.85],
    countries: ['Singapore', 'Thailand', 'Indonesia', 'China', 'Australia', 'United Kingdom'],
    countryRevenue: [5.05, 3.42, 2.67, 1.80, 1.10, 0.81],
    countryCompetitorGap: ['+8.5%', '+12.0%', '+5.4%', '-2.1%', '+15.2%', '+9.8%']
  },
  asean: {
    revenue: 'RM 11.14M',
    targetAchievement: '106.8%',
    growth: '+22.4% YoY',
    topCountry: 'Singapore (45%)',
    months: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    actualRevenue: [1.35, 1.62, 1.81, 2.02, 2.14, 2.20],
    targetRevenue: [1.30, 1.50, 1.70, 1.90, 2.00, 2.10],
    countries: ['Singapore', 'Thailand', 'Indonesia', 'Vietnam', 'Philippines'],
    countryRevenue: [5.05, 3.42, 2.67, 0.65, 0.45],
    countryCompetitorGap: ['+8.5%', '+12.0%', '+5.4%', '+10.2%', '+6.8%']
  },
  global: {
    revenue: 'RM 3.71M',
    targetAchievement: '98.5%',
    growth: '+9.2% YoY',
    topCountry: 'China (48%)',
    months: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    actualRevenue: [0.47, 0.53, 0.59, 0.63, 0.71, 0.78],
    targetRevenue: [0.50, 0.50, 0.60, 0.60, 0.70, 0.75],
    countries: ['China', 'Australia', 'United Kingdom', 'Japan', 'South Korea'],
    countryRevenue: [1.80, 1.10, 0.81, 0.55, 0.45],
    countryCompetitorGap: ['-2.1%', '+15.2%', '+9.8%', '+4.3%', '+7.1%']
  }
};

const ENERGY_DATA = {
  commercial: {
    mape: '4.82%',
    r2: '0.984',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    actual: [2850, 2740, 3120, 3290, 3410, 3350, 3480, 3520, 3390, 3280, 3150, 3080],
    sarima: [2820, 2760, 3090, 3250, 3380, 3320, 3510, 3490, 3410, 3250, 3180, 3050],
    xgboost: [2870, 2710, 3150, 3260, 3440, 3380, 3450, 3550, 3360, 3310, 3120, 3110]
  },
  industrial: {
    mape: '5.93%',
    r2: '0.976',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    actual: [4120, 3950, 4420, 4610, 4750, 4680, 4820, 4890, 4710, 4580, 4390, 4210],
    sarima: [4080, 4010, 4370, 4550, 4690, 4620, 4860, 4840, 4750, 4530, 4420, 4170],
    xgboost: [4150, 3910, 4460, 4580, 4790, 4710, 4790, 4920, 4680, 4610, 4360, 4250]
  }
};

// Initialize Sandbox
function initSandbox() {
  renderMaxisView('all');
}

// Switch Sandbox Tabs
window.switchSandboxTab = function(tabName) {
  activeView = tabName;
  
  document.querySelectorAll('.sandbox-tab-btn').forEach(btn => {
    btn.classList.remove('bg-sky-600', 'text-white', 'shadow-lg');
    btn.classList.add('text-slate-400', 'hover:text-slate-200');
  });

  const activeBtn = document.getElementById('tab-btn-' + tabName);
  if (activeBtn) {
    activeBtn.classList.add('bg-sky-600', 'text-white', 'shadow-lg');
    activeBtn.classList.remove('text-slate-400', 'hover:text-slate-200');
  }

  // Toggle container views
  const viewMaxis = document.getElementById('view-maxis');
  const viewEnergy = document.getElementById('view-energy');
  const viewPoverty = document.getElementById('view-poverty');

  if (viewMaxis) viewMaxis.classList.toggle('hidden', tabName !== 'maxis');
  if (viewEnergy) viewEnergy.classList.toggle('hidden', tabName !== 'energy');
  if (viewPoverty) viewPoverty.classList.toggle('hidden', tabName !== 'poverty');

  if (tabName === 'maxis') {
    renderMaxisView('all');
  } else if (tabName === 'energy') {
    renderEnergyView('commercial');
  } else if (tabName === 'poverty') {
    renderPovertyView();
  }
};

// Render Maxis Telco Analytics
function renderMaxisView(regionKey) {
  const data = MAXIS_DATA[regionKey] || MAXIS_DATA.all;

  // Update KPI Cards
  const revEl = document.getElementById('maxis-kpi-rev');
  const achEl = document.getElementById('maxis-kpi-ach');
  const growthEl = document.getElementById('maxis-kpi-growth');
  const countryEl = document.getElementById('maxis-kpi-top');

  if (revEl) revEl.innerText = data.revenue;
  if (achEl) achEl.innerText = data.targetAchievement;
  if (growthEl) growthEl.innerText = data.growth;
  if (countryEl) countryEl.innerText = data.topCountry;

  // Render Monthly Trend Chart
  const ctxTrend = document.getElementById('chart-maxis-trend');
  if (ctxTrend) {
    if (maxisTrendChart) maxisTrendChart.destroy();
    maxisTrendChart = new Chart(ctxTrend, {
      type: 'line',
      data: {
        labels: data.months,
        datasets: [
          {
            label: 'Actual Roaming Revenue (RM M)',
            data: data.actualRevenue,
            borderColor: '#38BDF8',
            backgroundColor: 'rgba(56, 189, 248, 0.15)',
            borderWidth: 3,
            fill: true,
            tension: 0.35,
            pointBackgroundColor: '#38BDF8',
            pointRadius: 4
          },
          {
            label: 'Budget / Target Revenue (RM M)',
            data: data.targetRevenue,
            borderColor: '#94A3B8',
            borderDash: [5, 5],
            borderWidth: 2,
            fill: false,
            tension: 0.2,
            pointBackgroundColor: '#94A3B8',
            pointRadius: 3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: '#CBD5E1', font: { family: 'Plus Jakarta Sans' } }
          },
          tooltip: {
            callbacks: {
              label: function(ctx) { return ctx.dataset.label + ': RM ' + ctx.parsed.y.toFixed(2) + 'M'; }
            }
          }
        },
        scales: {
          x: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { color: '#94A3B8' }
          },
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: {
              color: '#94A3B8',
              callback: function(v) { return 'RM ' + v + 'M'; }
            }
          }
        }
      }
    });
  }

  // Render Country Breakdown Bar Chart
  const ctxCountry = document.getElementById('chart-maxis-country');
  if (ctxCountry) {
    if (maxisCountryChart) maxisCountryChart.destroy();
    maxisCountryChart = new Chart(ctxCountry, {
      type: 'bar',
      data: {
        labels: data.countries,
        datasets: [{
          label: 'Revenue by Destination (RM M)',
          data: data.countryRevenue,
          backgroundColor: [
            '#0284C7',
            '#0EA5E9',
            '#38BDF8',
            '#7DD3FC',
            '#6366F1',
            '#818CF8'
          ],
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: function(ctx) { return 'Revenue: RM ' + ctx.parsed.y.toFixed(2) + 'M'; }
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#94A3B8', maxRotation: 45, minRotation: 0 }
          },
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: {
              color: '#94A3B8',
              callback: function(v) { return 'RM ' + v + 'M'; }
            }
          }
        }
      }
    });
  }
}

// Change Maxis Region Filter
window.filterMaxisRegion = function(regionKey, element) {
  document.querySelectorAll('.maxis-region-filter').forEach(btn => {
    btn.classList.remove('bg-sky-500/20', 'text-sky-300', 'border-sky-500/50');
    btn.classList.add('bg-slate-800/60', 'text-slate-400', 'border-slate-700/50');
  });
  element.classList.add('bg-sky-500/20', 'text-sky-300', 'border-sky-500/50');
  element.classList.remove('bg-slate-800/60', 'text-slate-400', 'border-slate-700/50');

  renderMaxisView(regionKey);
};

// Render Energy Forecasting View (SARIMA vs XGBoost)
function renderEnergyView(sectorKey) {
  const data = ENERGY_DATA[sectorKey] || ENERGY_DATA.commercial;

  const mapeEl = document.getElementById('energy-kpi-mape');
  const r2El = document.getElementById('energy-kpi-r2');
  if (mapeEl) mapeEl.innerText = data.mape;
  if (r2El) r2El.innerText = data.r2;

  const ctxEnergy = document.getElementById('chart-energy-forecast');
  if (ctxEnergy) {
    if (energyForecastChart) energyForecastChart.destroy();
    energyForecastChart = new Chart(ctxEnergy, {
      type: 'line',
      data: {
        labels: data.months,
        datasets: [
          {
            label: 'Actual Grid Demand (GWh)',
            data: data.actual,
            borderColor: '#FFFFFF',
            backgroundColor: 'transparent',
            borderWidth: 2.5,
            pointRadius: 4,
            pointBackgroundColor: '#FFFFFF'
          },
          {
            label: 'SARIMA Model (In R)',
            data: data.sarima,
            borderColor: '#34D399',
            backgroundColor: 'rgba(52, 211, 153, 0.08)',
            borderWidth: 2,
            borderDash: [4, 4],
            pointRadius: 3,
            pointBackgroundColor: '#34D399'
          },
          {
            label: 'XGBoost ML Model',
            data: data.xgboost,
            borderColor: '#F59E0B',
            backgroundColor: 'rgba(245, 158, 11, 0.08)',
            borderWidth: 2,
            pointRadius: 3,
            pointBackgroundColor: '#F59E0B'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: '#CBD5E1', font: { family: 'Plus Jakarta Sans' } }
          },
          tooltip: {
            callbacks: {
              label: function(ctx) { return ctx.dataset.label + ': ' + ctx.parsed.y + ' GWh'; }
            }
          }
        },
        scales: {
          x: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { color: '#94A3B8' }
          },
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: {
              color: '#94A3B8',
              callback: function(v) { return v + ' GWh'; }
            }
          }
        }
      }
    });
  }
}

window.filterEnergySector = function(sectorKey, element) {
  document.querySelectorAll('.energy-sector-filter').forEach(btn => {
    btn.classList.remove('bg-emerald-500/20', 'text-emerald-300', 'border-emerald-500/50');
    btn.classList.add('bg-slate-800/60', 'text-slate-400', 'border-slate-700/50');
  });
  element.classList.add('bg-emerald-500/20', 'text-emerald-300', 'border-emerald-500/50');
  element.classList.remove('bg-slate-800/60', 'text-slate-400', 'border-slate-700/50');

  renderEnergyView(sectorKey);
};

// Render DOSM Poverty Datathon View
function renderPovertyView() {
  const ctxPoverty = document.getElementById('chart-poverty-model');
  if (ctxPoverty) {
    if (povertyModelChart) povertyModelChart.destroy();
    povertyModelChart = new Chart(ctxPoverty, {
      type: 'bar',
      data: {
        labels: ['XGBoost (Champion)', 'Random Forest', 'Decision Tree', 'Logistic Regression'],
        datasets: [
          {
            label: 'Accuracy Rate (%)',
            data: [100.0, 94.2, 88.0, 86.5],
            backgroundColor: ['#10B981', '#38BDF8', '#818CF8', '#64748B'],
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: function(ctx) { return 'Model Accuracy: ' + ctx.parsed.y + '%'; }
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#94A3B8' }
          },
          y: {
            min: 80,
            max: 102,
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: {
              color: '#94A3B8',
              callback: function(v) { return v + '%'; }
            }
          }
        }
      }
    });
  }
}

// Auto init on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  if (typeof Chart !== 'undefined') {
    initSandbox();
  }
});
