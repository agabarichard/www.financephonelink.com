document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('paymentModeChart');
  if (!root) return;

  const chartOptions = {
    plugins: { legend: { position: 'bottom' } },
    responsive: true,
    maintainAspectRatio: false
  };

  const analyticsData = {
    month: {
      kpi: { collections: 'UGX 78M', installment: 'UGX 44,700', onTime: '86%', defaults: '14%' },
      notes: { collections: '+12% vs last month', installment: 'Across active plans', onTime: 'Healthy repayment behavior', defaults: 'Requires follow-up' },
      paymentMode: [78, 246, 88],
      brands: [132, 108, 86, 54, 32],
      collectionLabels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      collections: [16, 18, 20, 24],
      repaymentStatus: [86, 9, 5],
      supplierPerf: [24, 19, 17, 12],
      insights: [
        'Weekly payment mode is most preferred by customers.',
        'Samsung and Tecno lead this month financed orders.',
        'Collections improved toward month end.',
        'Overdue group above 7 days requires immediate follow-up.'
      ]
    },
    quarter: {
      kpi: { collections: 'UGX 214M', installment: 'UGX 43,900', onTime: '84%', defaults: '16%' },
      notes: { collections: '+9% vs previous quarter', installment: 'Across active plans', onTime: 'Stable repayment behavior', defaults: 'Moderate risk segment rising' },
      paymentMode: [210, 702, 255],
      brands: [365, 322, 248, 170, 95],
      collectionLabels: ['Dec', 'Jan', 'Feb'],
      collections: [65, 70, 78],
      repaymentStatus: [84, 10, 6],
      supplierPerf: [69, 57, 49, 39],
      insights: [
        'Weekly mode remains dominant across 3 months.',
        'Samsung still leads, while Redmi share is growing.',
        'Collections trend is upward month-to-month.',
        'Defaults increased slightly; strengthen reminder cycles.'
      ]
    },
    half: {
      kpi: { collections: 'UGX 384M', installment: 'UGX 42,800', onTime: '83%', defaults: '17%' },
      notes: { collections: '+14% vs prior 6 months', installment: 'Across active plans', onTime: 'Needs improvement', defaults: 'Higher-risk accounts increasing' },
      paymentMode: [418, 1290, 490],
      brands: [640, 566, 455, 280, 150],
      collectionLabels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
      collections: [52, 58, 61, 65, 70, 78],
      repaymentStatus: [83, 11, 6],
      supplierPerf: [120, 99, 87, 78],
      insights: [
        'Customer base keeps favoring weekly repayments.',
        'Tecno and Redmi are gaining share vs premium brands.',
        'Collection trend is consistently positive over 6 months.',
        'Focus on overdue clusters in month 1 of new loans.'
      ]
    },
    year: {
      kpi: { collections: 'UGX 716M', installment: 'UGX 41,600', onTime: '82%', defaults: '18%' },
      notes: { collections: '+21% YoY', installment: 'Across active plans', onTime: 'Long-term pressure visible', defaults: 'Risk controls recommended' },
      paymentMode: [810, 2480, 920],
      brands: [1210, 1088, 850, 510, 290],
      collectionLabels: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
      collections: [38, 42, 46, 49, 51, 54, 52, 58, 61, 65, 70, 78],
      repaymentStatus: [82, 12, 6],
      supplierPerf: [226, 191, 162, 137],
      insights: [
        'Weekly payment stays strongest over the full year.',
        'Samsung leads annual volume, with Tecno second.',
        'Collections show steady annual growth trajectory.',
        'Default ratio needs tighter customer screening and follow-up.'
      ]
    }
  };

  const paymentModeChart = new Chart(document.getElementById('paymentModeChart'), {
    type: 'bar',
    data: {
      labels: ['Daily', 'Weekly', 'Monthly'],
      datasets: [{ label: 'Customers', data: [], backgroundColor: ['#f59e0b', '#0f4d3a', '#f07f23'], borderRadius: 8 }]
    },
    options: { ...chartOptions, scales: { y: { beginAtZero: true } } }
  });

  const brandPreferenceChart = new Chart(document.getElementById('brandPreferenceChart'), {
    type: 'doughnut',
    data: {
      labels: ['Samsung', 'Tecno', 'Redmi', 'Infinix', 'iPhone'],
      datasets: [{ data: [], backgroundColor: ['#0f4d3a', '#f07f23', '#16a34a', '#f59e0b', '#6366f1'] }]
    },
    options: chartOptions
  });

  const monthlyCollectionsChart = new Chart(document.getElementById('monthlyCollectionsChart'), {
    type: 'line',
    data: {
      labels: [],
      datasets: [{ label: 'Collections (UGX Millions)', data: [], fill: true, borderColor: '#0f4d3a', backgroundColor: 'rgba(15,77,58,0.15)', tension: 0.35 }]
    },
    options: { ...chartOptions, scales: { y: { beginAtZero: true } } }
  });

  const repaymentStatusChart = new Chart(document.getElementById('repaymentStatusChart'), {
    type: 'pie',
    data: {
      labels: ['On-time', 'Pending', 'Overdue'],
      datasets: [{ data: [], backgroundColor: ['#16a34a', '#f59e0b', '#dc2626'] }]
    },
    options: chartOptions
  });

  const supplierPerformanceChart = new Chart(document.getElementById('supplierPerformanceChart'), {
    type: 'bar',
    data: {
      labels: ['Kampala Devices', 'Smart Hub', 'Kla Mobile', 'Mbarara Digital'],
      datasets: [{ label: 'Revenue (UGX Millions)', data: [], backgroundColor: ['#0f4d3a', '#f07f23', '#16a34a', '#f59e0b'], borderRadius: 8 }]
    },
    options: { ...chartOptions, indexAxis: 'y', scales: { x: { beginAtZero: true } } }
  });

  function applyRange(rangeKey) {
    const entry = analyticsData[rangeKey];
    if (!entry) return;

    paymentModeChart.data.datasets[0].data = entry.paymentMode;
    paymentModeChart.update();

    brandPreferenceChart.data.datasets[0].data = entry.brands;
    brandPreferenceChart.update();

    monthlyCollectionsChart.data.labels = entry.collectionLabels;
    monthlyCollectionsChart.data.datasets[0].data = entry.collections;
    monthlyCollectionsChart.update();

    repaymentStatusChart.data.datasets[0].data = entry.repaymentStatus;
    repaymentStatusChart.update();

    supplierPerformanceChart.data.datasets[0].data = entry.supplierPerf;
    supplierPerformanceChart.update();

    document.getElementById('kpiCollections').textContent = entry.kpi.collections;
    document.getElementById('kpiInstallment').textContent = entry.kpi.installment;
    document.getElementById('kpiOnTime').textContent = entry.kpi.onTime;
    document.getElementById('kpiDefault').textContent = entry.kpi.defaults;

    document.getElementById('kpiCollectionsNote').textContent = entry.notes.collections;
    document.getElementById('kpiInstallmentNote').textContent = entry.notes.installment;
    document.getElementById('kpiOnTimeNote').textContent = entry.notes.onTime;
    document.getElementById('kpiDefaultNote').textContent = entry.notes.defaults;

    const insightList = document.getElementById('insightList');
    insightList.innerHTML = entry.insights.map(item => `<li>${item}</li>`).join('');
  }

  document.querySelectorAll('.analytics-range').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.analytics-range').forEach(item => item.classList.remove('active'));
      button.classList.add('active');
      applyRange(button.dataset.range);
    });
  });

  applyRange('month');
});
