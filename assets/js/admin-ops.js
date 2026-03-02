function filterTableRows(tableId, searchId, selectPairs = []) {
  const table = document.getElementById(tableId);
  const searchInput = document.getElementById(searchId);
  if (!table || !searchInput) return;

  const rows = Array.from(table.querySelectorAll('tbody tr'));

  function applyFilter() {
    const query = searchInput.value.trim().toLowerCase();

    rows.forEach(row => {
      const matchesSearch = !query || row.textContent.toLowerCase().includes(query);
      const matchesSelects = selectPairs.every(pair => {
        const element = document.getElementById(pair.selectId);
        if (!element || element.value === 'all') return true;
        return (row.dataset[pair.dataKey] || '').toLowerCase() === element.value.toLowerCase();
      });

      row.style.display = matchesSearch && matchesSelects ? '' : 'none';
    });
  }

  searchInput.addEventListener('input', applyFilter);
  selectPairs.forEach(pair => {
    const element = document.getElementById(pair.selectId);
    element?.addEventListener('change', applyFilter);
  });

  applyFilter();
}

function wireClearButton(buttonId, resetItems, tableRefresh) {
  const button = document.getElementById(buttonId);
  if (!button) return;
  button.addEventListener('click', () => {
    resetItems.forEach(item => {
      const element = document.getElementById(item.id);
      if (!element) return;
      if (item.type === 'input') element.value = '';
      if (item.type === 'select') element.value = 'all';
    });
    tableRefresh();
  });
}

function initLiveTimeFeed() {
  const liveTimeItems = document.querySelectorAll('.js-live-time');
  if (!liveTimeItems.length) return;

  function updateLiveTime() {
    const now = new Date();
    const stamp = now.toLocaleTimeString('en-UG', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    liveTimeItems.forEach(item => {
      item.textContent = `Updated ${stamp}`;
    });
  }

  updateLiveTime();
  setInterval(updateLiveTime, 5000);
}

document.addEventListener('DOMContentLoaded', () => {
  filterTableRows('submissionTable', 'submissionSearch', [
    { selectId: 'submissionTypeFilter', dataKey: 'type' },
    { selectId: 'submissionStatusFilter', dataKey: 'status' }
  ]);

  filterTableRows('paymentTable', 'paymentSearch', [
    { selectId: 'paymentStatusFilter', dataKey: 'status' },
    { selectId: 'paymentWindowFilter', dataKey: 'window' }
  ]);

  filterTableRows('ticketTable', 'ticketSearch', [
    { selectId: 'ticketPriorityFilter', dataKey: 'priority' },
    { selectId: 'ticketStatusFilter', dataKey: 'status' }
  ]);

  filterTableRows('customerTable', 'customerSearch', [
    { selectId: 'customerGenderFilter', dataKey: 'gender' },
    { selectId: 'customerDeviceFilter', dataKey: 'device' }
  ]);

  filterTableRows('vendorTable', 'vendorSearch', [
    { selectId: 'vendorRegionFilter', dataKey: 'region' },
    { selectId: 'vendorStatusFilter', dataKey: 'status' }
  ]);

  filterTableRows('financeTable', 'financeSearch', [
    { selectId: 'financeStatusFilter', dataKey: 'status' },
    { selectId: 'financeTypeFilter', dataKey: 'type' }
  ]);

  wireClearButton('clearSubmissionFilters', [
    { id: 'submissionSearch', type: 'input' },
    { id: 'submissionTypeFilter', type: 'select' },
    { id: 'submissionStatusFilter', type: 'select' }
  ], () => document.getElementById('submissionSearch')?.dispatchEvent(new Event('input')));

  wireClearButton('clearPaymentFilters', [
    { id: 'paymentSearch', type: 'input' },
    { id: 'paymentStatusFilter', type: 'select' },
    { id: 'paymentWindowFilter', type: 'select' }
  ], () => document.getElementById('paymentSearch')?.dispatchEvent(new Event('input')));

  wireClearButton('clearTicketFilters', [
    { id: 'ticketSearch', type: 'input' },
    { id: 'ticketPriorityFilter', type: 'select' },
    { id: 'ticketStatusFilter', type: 'select' }
  ], () => document.getElementById('ticketSearch')?.dispatchEvent(new Event('input')));

  wireClearButton('clearCustomerFilters', [
    { id: 'customerSearch', type: 'input' },
    { id: 'customerGenderFilter', type: 'select' },
    { id: 'customerDeviceFilter', type: 'select' }
  ], () => document.getElementById('customerSearch')?.dispatchEvent(new Event('input')));

  wireClearButton('clearVendorFilters', [
    { id: 'vendorSearch', type: 'input' },
    { id: 'vendorRegionFilter', type: 'select' },
    { id: 'vendorStatusFilter', type: 'select' }
  ], () => document.getElementById('vendorSearch')?.dispatchEvent(new Event('input')));

  wireClearButton('clearFinanceFilters', [
    { id: 'financeSearch', type: 'input' },
    { id: 'financeStatusFilter', type: 'select' },
    { id: 'financeTypeFilter', type: 'select' }
  ], () => document.getElementById('financeSearch')?.dispatchEvent(new Event('input')));

  initLiveTimeFeed();
});
