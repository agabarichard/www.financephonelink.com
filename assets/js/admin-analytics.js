document.addEventListener('DOMContentLoaded', () => {
  const chartOptions = {
    plugins: { legend: { position: 'bottom' } },
    responsive: true,
    maintainAspectRatio: false
  };

  const activityChartCanvas = document.getElementById('adminActivityChart');
  if (activityChartCanvas) {
    new Chart(activityChartCanvas, {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
          {
            label: 'New Customer Applications',
            data: [144, 182, 176, 201, 223, 198, 169],
            borderColor: '#0f4d3a',
            backgroundColor: 'rgba(15,77,58,0.12)',
            fill: true,
            tension: 0.35
          },
          {
            label: 'Daily Payments Processed',
            data: [920, 970, 990, 1045, 1080, 1012, 968],
            borderColor: '#f07f23',
            backgroundColor: 'rgba(240,127,35,0.12)',
            fill: true,
            tension: 0.35
          }
        ]
      },
      options: { ...chartOptions, scales: { y: { beginAtZero: true } } }
    });
  }

  const growthCanvas = document.getElementById('adminGrowthChart');
  if (growthCanvas) {
    new Chart(growthCanvas, {
      type: 'bar',
      data: {
        labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
        datasets: [
          { label: 'Customers', data: [10800, 11140, 11430, 11820, 12180, 12445], backgroundColor: '#0f4d3a' },
          { label: 'Vendors', data: [168, 176, 185, 194, 205, 218], backgroundColor: '#f07f23' }
        ]
      },
      options: { ...chartOptions, scales: { y: { beginAtZero: true } } }
    });
  }

  const regionCanvas = document.getElementById('adminRegionChart');
  if (regionCanvas) {
    new Chart(regionCanvas, {
      type: 'doughnut',
      data: {
        labels: ['Central', 'Western', 'Eastern', 'Northern'],
        datasets: [{ data: [46, 24, 18, 12], backgroundColor: ['#0f4d3a', '#f07f23', '#16a34a', '#6366f1'] }]
      },
      options: chartOptions
    });
  }

  const loanCanvas = document.getElementById('adminLoanChart');
  if (loanCanvas) {
    new Chart(loanCanvas, {
      type: 'line',
      data: {
        labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
        datasets: [
          { label: 'On-time', data: [79, 81, 82, 83, 84, 86], borderColor: '#16a34a', tension: 0.3 },
          { label: 'Pending', data: [13, 12, 11, 10, 9, 9], borderColor: '#f59e0b', tension: 0.3 },
          { label: 'Overdue', data: [8, 7, 7, 7, 7, 5], borderColor: '#dc2626', tension: 0.3 }
        ]
      },
      options: { ...chartOptions, scales: { y: { beginAtZero: true, max: 100 } } }
    });
  }

  const riskCanvas = document.getElementById('adminRiskChart');
  if (riskCanvas) {
    new Chart(riskCanvas, {
      type: 'pie',
      data: {
        labels: ['Low Risk', 'Medium Risk', 'High Risk'],
        datasets: [{ data: [68, 22, 10], backgroundColor: ['#16a34a', '#f59e0b', '#dc2626'] }]
      },
      options: chartOptions
    });
  }

  const preferredDeviceCanvas = document.getElementById('adminPreferredDeviceChart');
  const genderCanvas = document.getElementById('adminGenderChart');
  const regionFilter = document.getElementById('adminRegionFilter');
  const genderFilter = document.getElementById('adminGenderFilter');
  const deviceFilter = document.getElementById('adminDeviceFilter');

  if (preferredDeviceCanvas && genderCanvas) {
    const preferredDeviceSets = {
      all: [42, 26, 18, 14],
      youth: [35, 31, 22, 12],
      sme: [48, 21, 17, 14],
      rural: [38, 28, 19, 15]
    };

    const genderSets = {
      all: [46, 52, 2],
      female: [100, 0, 0],
      male: [0, 100, 0],
      other: [0, 0, 100]
    };

    const regionAdjustment = {
      all: [0, 0, 0, 0],
      central: [4, -2, -1, -1],
      western: [-1, 3, -1, -1],
      eastern: [-2, -1, 4, -1],
      northern: [-1, 0, -2, 3]
    };

    const preferredDeviceChart = new Chart(preferredDeviceCanvas, {
      type: 'bar',
      data: {
        labels: ['Samsung', 'Tecno', 'Redmi', 'Infinix'],
        datasets: [{ label: 'Preference %', data: preferredDeviceSets.all, backgroundColor: ['#0f4d3a', '#f07f23', '#16a34a', '#f59e0b'], borderRadius: 8 }]
      },
      options: { ...chartOptions, scales: { y: { beginAtZero: true, max: 60 } } }
    });

    const genderChart = new Chart(genderCanvas, {
      type: 'doughnut',
      data: {
        labels: ['Female', 'Male', 'Other'],
        datasets: [{ data: genderSets.all, backgroundColor: ['#ec4899', '#3b82f6', '#10b981'] }]
      },
      options: chartOptions
    });

    function updateFilteredAnalytics() {
      const selectedRegion = regionFilter?.value || 'all';
      const selectedGender = genderFilter?.value || 'all';
      const selectedDevice = deviceFilter?.value || 'all';

      const base = preferredDeviceSets[selectedDevice] || preferredDeviceSets.all;
      const adjustment = regionAdjustment[selectedRegion] || regionAdjustment.all;
      const adjusted = base.map((value, index) => Math.max(5, value + adjustment[index]));

      preferredDeviceChart.data.datasets[0].data = adjusted;
      preferredDeviceChart.update();

      genderChart.data.datasets[0].data = genderSets[selectedGender] || genderSets.all;
      genderChart.update();
    }

    [regionFilter, genderFilter, deviceFilter].forEach(control => {
      control?.addEventListener('change', updateFilteredAnalytics);
    });

    updateFilteredAnalytics();
  }
});
