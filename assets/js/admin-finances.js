document.addEventListener('DOMContentLoaded', () => {
  const vendorRecords = [
    { name: 'Kampala Devices Ltd', location: 'Central', salesM: 240, commissionM: 24, owesM: 2.3 },
    { name: 'Smart Hub Uganda', location: 'Central', salesM: 194, commissionM: 19.4, owesM: 4.9 },
    { name: 'Mbarara Digital', location: 'Western', salesM: 123, commissionM: 12.3, owesM: 1.82 },
    { name: 'Kla Mobile', location: 'Central', salesM: 72.4, commissionM: 7.24, owesM: 3.1 }
  ];

  const totalSalesM = vendorRecords.reduce((sum, item) => sum + item.salesM, 0);
  const totalCommissionM = vendorRecords.reduce((sum, item) => sum + item.commissionM, 0);
  const totalOwesM = vendorRecords.reduce((sum, item) => sum + item.owesM, 0);
  const vendorNetM = totalSalesM - totalCommissionM;

  const formatUGX = (millions) => `UGX ${(millions * 1000000).toLocaleString('en-UG')}`;

  const totalSalesEl = document.getElementById('kpiTotalSales');
  const totalCommissionEl = document.getElementById('kpiPlatformCommission');
  const vendorNetEl = document.getElementById('kpiVendorNet');
  const vendorOwesEl = document.getElementById('kpiVendorsOwe');

  if (totalSalesEl) totalSalesEl.textContent = formatUGX(totalSalesM);
  if (totalCommissionEl) totalCommissionEl.textContent = formatUGX(totalCommissionM);
  if (vendorNetEl) vendorNetEl.textContent = formatUGX(vendorNetM);
  if (vendorOwesEl) vendorOwesEl.textContent = formatUGX(totalOwesM);

  const flowCanvas = document.getElementById('financeFlowChart');
  const regionCanvas = document.getElementById('regionCommissionChart');
  const vendorCommissionCanvas = document.getElementById('vendorCommissionChart');
  const vendorBalanceCanvas = document.getElementById('vendorBalanceChart');
  const requestTypeCanvas = document.getElementById('vendorRequestTypeChart');
  if (!flowCanvas || !regionCanvas || !vendorCommissionCanvas || !vendorBalanceCanvas || !requestTypeCanvas) return;

  const baseOptions = {
    plugins: { legend: { position: 'bottom' } },
    responsive: true,
    maintainAspectRatio: false
  };

  new Chart(flowCanvas, {
    type: 'line',
    data: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      datasets: [
        { label: 'Gross Sales (UGX M)', data: [130, 140, 160, 199.4], borderColor: '#0f4d3a', backgroundColor: 'rgba(15,77,58,0.1)', fill: true, tension: 0.3 },
        { label: 'Platform Commission (UGX M)', data: [13, 14, 16, 19.94], borderColor: '#f07f23', backgroundColor: 'rgba(240,127,35,0.1)', fill: true, tension: 0.3 }
      ]
    },
    options: { ...baseOptions, scales: { y: { beginAtZero: true } } }
  });

  const regionTotals = { Central: 0, Western: 0, Eastern: 0, Northern: 0 };
  vendorRecords.forEach(vendor => {
    regionTotals[vendor.location] = (regionTotals[vendor.location] || 0) + vendor.commissionM;
  });

  new Chart(regionCanvas, {
    type: 'bar',
    data: {
      labels: Object.keys(regionTotals),
      datasets: [{ label: 'Commission (UGX M)', data: Object.values(regionTotals), backgroundColor: ['#0f4d3a', '#f07f23', '#16a34a', '#6366f1'], borderRadius: 8 }]
    },
    options: { ...baseOptions, scales: { y: { beginAtZero: true } } }
  });

  new Chart(vendorCommissionCanvas, {
    type: 'bar',
    data: {
      labels: vendorRecords.map(v => v.name),
      datasets: [{ label: 'Commission Gained (UGX M)', data: vendorRecords.map(v => v.commissionM), backgroundColor: '#0f4d3a', borderRadius: 8 }]
    },
    options: { ...baseOptions, scales: { y: { beginAtZero: true } } }
  });

  new Chart(vendorBalanceCanvas, {
    type: 'bar',
    data: {
      labels: vendorRecords.map(v => v.name),
      datasets: [
        { label: 'Vendor Owes System (UGX M)', data: vendorRecords.map(v => v.owesM), backgroundColor: '#dc2626', borderRadius: 8 },
        { label: 'System Gained (UGX M)', data: vendorRecords.map(v => v.commissionM), backgroundColor: '#2563eb', borderRadius: 8 }
      ]
    },
    options: { ...baseOptions, scales: { y: { beginAtZero: true } } }
  });

  new Chart(requestTypeCanvas, {
    type: 'doughnut',
    data: {
      labels: ['Payout Requests', 'Adjustments', 'Waivers'],
      datasets: [{ data: [58, 20, 8], backgroundColor: ['#f07f23', '#2563eb', '#f59e0b'] }]
    },
    options: baseOptions
  });
});
