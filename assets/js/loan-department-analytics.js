document.addEventListener('DOMContentLoaded', () => {
  if (typeof Chart === 'undefined') return;

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' }
    }
  };

  const applicationsVolumeCanvas = document.getElementById('applicationsVolumeChart');
  if (applicationsVolumeCanvas) {
    new Chart(applicationsVolumeCanvas, {
      type: 'line',
      data: {
        labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'],
        datasets: [
          {
            label: 'Applications',
            data: [94, 108, 112, 121, 118, 128],
            borderColor: '#0f4d3a',
            backgroundColor: 'rgba(15,77,58,0.10)',
            fill: true,
            tension: 0.3
          },
          {
            label: 'Approved',
            data: [61, 74, 78, 86, 84, 95],
            borderColor: '#f07f23',
            backgroundColor: 'rgba(240,127,35,0.12)',
            fill: true,
            tension: 0.3
          }
        ]
      },
      options: {
        ...commonOptions,
        scales: { y: { beginAtZero: true } }
      }
    });
  }

  const applicationRiskCanvas = document.getElementById('applicationRiskChart');
  if (applicationRiskCanvas) {
    new Chart(applicationRiskCanvas, {
      type: 'doughnut',
      data: {
        labels: ['Low Risk', 'Medium Risk', 'High Risk'],
        datasets: [{ data: [46, 39, 15], backgroundColor: ['#16a34a', '#f59e0b', '#dc2626'] }]
      },
      options: commonOptions
    });
  }

  const approvalDecisionCanvas = document.getElementById('approvalDecisionChart');
  if (approvalDecisionCanvas) {
    new Chart(approvalDecisionCanvas, {
      type: 'doughnut',
      data: {
        labels: ['Approved', 'Rejected', 'Escalated Review'],
        datasets: [{ data: [74, 18, 8], backgroundColor: ['#16a34a', '#dc2626', '#f59e0b'] }]
      },
      options: commonOptions
    });
  }

  const repaymentTrendCanvas = document.getElementById('repaymentTrendChart');
  if (repaymentTrendCanvas) {
    new Chart(repaymentTrendCanvas, {
      type: 'bar',
      data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        datasets: [
          {
            label: 'Expected',
            data: [17.2, 18.5, 19.4, 20.1],
            backgroundColor: '#cbd5e1',
            borderRadius: 8
          },
          {
            label: 'Collected',
            data: [16.1, 18.2, 18.9, 19.7],
            backgroundColor: '#0f4d3a',
            borderRadius: 8
          }
        ]
      },
      options: {
        ...commonOptions,
        scales: { y: { beginAtZero: true } }
      }
    });
  }

  const delinquencyBucketCanvas = document.getElementById('delinquencyBucketChart');
  if (delinquencyBucketCanvas) {
    new Chart(delinquencyBucketCanvas, {
      type: 'pie',
      data: {
        labels: ['1-7 Days', '8-30 Days', '31-60 Days', '60+ Days'],
        datasets: [{ data: [89, 63, 24, 11], backgroundColor: ['#22c55e', '#f59e0b', '#f97316', '#dc2626'] }]
      },
      options: commonOptions
    });
  }

  const defaultRateCanvas = document.getElementById('defaultRateChart');
  if (defaultRateCanvas) {
    new Chart(defaultRateCanvas, {
      type: 'bar',
      data: {
        labels: ['Tier A', 'Tier B', 'Tier C'],
        datasets: [{ label: 'Default %', data: [3.2, 7.6, 14.1], backgroundColor: ['#16a34a', '#f59e0b', '#dc2626'], borderRadius: 8 }]
      },
      options: {
        ...commonOptions,
        scales: { y: { beginAtZero: true } }
      }
    });
  }

  const recoveryRateCanvas = document.getElementById('recoveryRateChart');
  if (recoveryRateCanvas) {
    new Chart(recoveryRateCanvas, {
      type: 'line',
      data: {
        labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
        datasets: [{
          label: 'Recovery %',
          data: [68, 71, 73, 74, 76, 79],
          borderColor: '#0f4d3a',
          backgroundColor: 'rgba(15,77,58,0.10)',
          fill: true,
          tension: 0.3
        }]
      },
      options: {
        ...commonOptions,
        scales: { y: { beginAtZero: true } }
      }
    });
  }

  const regionalPerformanceCanvas = document.getElementById('regionalPerformanceChart');
  if (regionalPerformanceCanvas) {
    new Chart(regionalPerformanceCanvas, {
      type: 'radar',
      data: {
        labels: ['Central', 'Western', 'Eastern', 'Northern'],
        datasets: [{
          label: 'Portfolio Health Score',
          data: [82, 78, 74, 69],
          borderColor: '#f07f23',
          backgroundColor: 'rgba(240,127,35,0.18)',
          pointBackgroundColor: '#f07f23'
        }]
      },
      options: {
        ...commonOptions,
        scales: { r: { beginAtZero: true, max: 100 } }
      }
    });
  }
});
