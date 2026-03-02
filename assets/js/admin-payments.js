document.addEventListener('DOMContentLoaded', () => {
  const flowCanvas = document.getElementById('moneyFlowChart');
  const splitCanvas = document.getElementById('inflowSplitChart');
  const payoutCanvas = document.getElementById('vendorPayoutChart');
  if (!flowCanvas || !splitCanvas || !payoutCanvas) return;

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
        {
          label: 'Total Inflow',
          data: [16, 18, 20, 24],
          borderColor: '#0f4d3a',
          backgroundColor: 'rgba(15,77,58,0.1)',
          fill: true,
          tension: 0.3
        },
        {
          label: 'Owner Commission',
          data: [1.92, 2.16, 2.4, 2.88],
          borderColor: '#f07f23',
          backgroundColor: 'rgba(240,127,35,0.1)',
          fill: true,
          tension: 0.3
        },
        {
          label: 'Vendor Payouts',
          data: [12.8, 14.4, 16, 19.2],
          borderColor: '#2563eb',
          backgroundColor: 'rgba(37,99,235,0.08)',
          fill: true,
          tension: 0.3
        }
      ]
    },
    options: {
      ...baseOptions,
      scales: {
        y: { beginAtZero: true, title: { display: true, text: 'UGX Millions' } }
      }
    }
  });

  new Chart(splitCanvas, {
    type: 'doughnut',
    data: {
      labels: ['Owner Commission', 'Vendor Payouts', 'Gateway/Operational Fees'],
      datasets: [{
        data: [12, 80, 8],
        backgroundColor: ['#f07f23', '#0f4d3a', '#94a3b8']
      }]
    },
    options: baseOptions
  });

  new Chart(payoutCanvas, {
    type: 'bar',
    data: {
      labels: ['Kampala Devices', 'Smart Hub', 'Mbarara Digital', 'Kla Mobile', 'Gulu Gadgets'],
      datasets: [{
        label: 'Vendor Payouts',
        data: [24, 19, 12, 5, 2.4],
        backgroundColor: ['#0f4d3a', '#f07f23', '#16a34a', '#f59e0b', '#6366f1'],
        borderRadius: 8
      }]
    },
    options: {
      ...baseOptions,
      scales: {
        y: { beginAtZero: true, title: { display: true, text: 'UGX Millions' } }
      }
    }
  });
});
