const customerLoan = {
  customerName: 'User One',
  phoneModel: 'Samsung Galaxy A15 5G',
  supplier: 'Kampala Devices Ltd',
  imei: '356789101234567',
  totalPrice: 1200000,
  paid: 720000,
  overdueDays: 2,
  lockAfterOverdueDays: 7,
  nextDueDate: '2026-03-05',
  mode: 'weekly',
  installment: {
    daily: 9000,
    weekly: 45000,
    monthly: 180000
  }
};

const browsePhones = [
  {
    id: 'a15',
    model: 'Samsung Galaxy A15 5G',
    specs: '6.5" FHD+, 6GB RAM, 128GB ROM, 5000mAh, 50MP camera',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80',
    offers: [
      { supplier: 'Kampala Devices Ltd', deposit: 180000, weekly: 45000, duration: 20 },
      { supplier: 'Smart Hub Uganda', deposit: 170000, weekly: 47000, duration: 20 },
      { supplier: 'Tech Village', deposit: 160000, weekly: 49500, duration: 20 }
    ]
  },
  {
    id: 'redmi13',
    model: 'Redmi Note 13',
    specs: '6.67" AMOLED, 8GB RAM, 256GB ROM, 5000mAh, 108MP camera',
    image: 'https://images.unsplash.com/photo-1603898037225-1f16dc2d3d10?auto=format&fit=crop&w=900&q=80',
    offers: [
      { supplier: 'Smart Hub Uganda', deposit: 210000, weekly: 52000, duration: 20 },
      { supplier: 'Kla Mobile Center', deposit: 200000, weekly: 54000, duration: 20 }
    ]
  },
  {
    id: 'camon30',
    model: 'Tecno Camon 30',
    specs: '6.78" AMOLED, 8GB RAM, 256GB ROM, 5000mAh, 50MP OIS',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80',
    offers: [
      { supplier: 'Mbarara Digital', deposit: 150000, weekly: 39000, duration: 22 },
      { supplier: 'Kampala Devices Ltd', deposit: 145000, weekly: 40000, duration: 22 }
    ]
  }
];

function formatUGX(value) {
  return `UGX ${Number(value).toLocaleString('en-UG')}`;
}

function computeProgress() {
  const remaining = Math.max(customerLoan.totalPrice - customerLoan.paid, 0);
  const percentPaid = Math.round((customerLoan.paid / customerLoan.totalPrice) * 100);
  const percentRemaining = 100 - percentPaid;
  const daysToLock = customerLoan.lockAfterOverdueDays - customerLoan.overdueDays;
  return { remaining, percentPaid, percentRemaining, daysToLock };
}

function hydrateHome() {
  const progress = computeProgress();
  const fill = document.getElementById('progressFill');
  const paidLabel = document.getElementById('paidPercent');
  const remLabel = document.getElementById('remainPercent');
  const paidAmt = document.getElementById('paidAmount');
  const remAmt = document.getElementById('remainingAmount');
  const lockHint = document.getElementById('lockHint');
  const phoneLabel = document.getElementById('homePhoneLabel');
  const supplierLabel = document.getElementById('homeSupplierLabel');
  const imeiLabel = document.getElementById('homeImeiLabel');

  if (!fill) return;

  fill.style.width = `${progress.percentPaid}%`;
  paidLabel.textContent = `${progress.percentPaid}% paid`;
  remLabel.textContent = `${progress.percentRemaining}% remaining`;
  paidAmt.textContent = formatUGX(customerLoan.paid);
  remAmt.textContent = formatUGX(progress.remaining);
  phoneLabel.textContent = customerLoan.phoneModel;
  supplierLabel.textContent = customerLoan.supplier;
  imeiLabel.textContent = customerLoan.imei;

  if (progress.daysToLock <= 0) {
    lockHint.textContent = 'Phone lock status: Device will lock now until payment is made.';
    lockHint.className = 'alert alert-danger mt-3';
  } else {
    lockHint.textContent = `Phone lock policy: locks after ${customerLoan.lockAfterOverdueDays} overdue days. You have ${progress.daysToLock} day(s) remaining.`;
    lockHint.className = 'alert alert-warning mt-3';
  }
}

function renderBrowsePhones() {
  const container = document.getElementById('browsePhoneGrid');
  if (!container) return;

  container.innerHTML = browsePhones.map(phone => `
    <div class="col-lg-4 col-md-6">
      <div class="phone-card h-100">
        <img src="${phone.image}" alt="${phone.model}">
        <div class="p-3">
          <h3 class="h6 text-theme-green mb-1">${phone.model}</h3>
          <p class="small text-muted mb-2">${phone.specs}</p>
          <div class="mb-2">
            ${phone.offers.map(offer => `
              <div class="offer-row small">
                <div class="d-flex justify-content-between"><strong>${offer.supplier}</strong><span>${formatUGX(offer.deposit)} deposit</span></div>
                <div class="d-flex justify-content-between text-muted"><span>${formatUGX(offer.weekly)}/week</span><span>${offer.duration} weeks</span></div>
                <button class="btn btn-sm btn-theme-orange mt-2 js-apply-offer"
                  data-model="${phone.model}"
                  data-specs="${phone.specs}"
                  data-image="${phone.image}"
                  data-supplier="${offer.supplier}"
                  data-deposit="${offer.deposit}"
                  data-weekly="${offer.weekly}"
                  data-duration="${offer.duration}">
                  Apply with this offer
                </button>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `).join('');

  bindApplyOfferButtons();
  renderCompareTable();
}

function renderCompareTable() {
  const table = document.getElementById('compareTableBody');
  if (!table) return;

  const rows = [];
  browsePhones.forEach(phone => {
    phone.offers.forEach(offer => {
      rows.push(`
        <tr>
          <td>${phone.model}</td>
          <td>${offer.supplier}</td>
          <td>${formatUGX(offer.deposit)}</td>
          <td>${formatUGX(offer.weekly)}</td>
          <td>${offer.duration} weeks</td>
        </tr>
      `);
    });
  });

  table.innerHTML = rows.join('');
}

function bindApplyOfferButtons() {
  document.querySelectorAll('.js-apply-offer').forEach(button => {
    button.addEventListener('click', () => {
      const payload = {
        model: button.dataset.model,
        specs: button.dataset.specs,
        image: button.dataset.image,
        supplier: button.dataset.supplier,
        deposit: button.dataset.deposit,
        weekly: button.dataset.weekly,
        duration: button.dataset.duration
      };
      localStorage.setItem('selectedOffer', JSON.stringify(payload));
      window.location.href = 'apply.html';
    });
  });
}

function hydrateApplyFromSelection() {
  const preview = document.getElementById('selectedOfferPreview');
  const hiddenModel = document.getElementById('selectedModel');
  const hiddenSupplier = document.getElementById('selectedSupplier');
  if (!preview) return;

  const selected = JSON.parse(localStorage.getItem('selectedOffer') || 'null');

  if (!selected) {
    preview.innerHTML = '<p class="text-muted mb-0">No phone selected yet. Go to Browse Phones and pick an offer.</p>';
    return;
  }

  hiddenModel.value = selected.model;
  hiddenSupplier.value = selected.supplier;

  preview.innerHTML = `
    <div class="d-flex gap-3 align-items-start">
      <img src="${selected.image}" alt="${selected.model}" style="width:120px;height:90px;object-fit:cover;border-radius:8px;border:1px solid #e5e7eb;">
      <div>
        <h4 class="h6 text-theme-green mb-1">${selected.model}</h4>
        <p class="small text-muted mb-1">${selected.specs}</p>
        <span class="supplier-chip">${selected.supplier}</span>
        <div class="small mt-2">Deposit: <strong>${formatUGX(selected.deposit)}</strong> | Weekly: <strong>${formatUGX(selected.weekly)}</strong> | Duration: <strong>${selected.duration} weeks</strong></div>
      </div>
    </div>
  `;
}

function hydrateSchedule() {
  const modeSelect = document.getElementById('modeSelect');
  const body = document.getElementById('scheduleBody');
  const meta = document.getElementById('scheduleMeta');
  if (!modeSelect || !body) return;

  function render(mode) {
    const installment = customerLoan.installment[mode];
    const remaining = customerLoan.totalPrice - customerLoan.paid;
    const count = Math.ceil(remaining / installment);
    const startDate = new Date(customerLoan.nextDueDate);
    const rows = [];

    for (let index = 0; index < count; index++) {
      const dueDate = new Date(startDate);
      if (mode === 'daily') dueDate.setDate(startDate.getDate() + index);
      if (mode === 'weekly') dueDate.setDate(startDate.getDate() + (index * 7));
      if (mode === 'monthly') dueDate.setMonth(startDate.getMonth() + index);

      const dueAmount = index === count - 1 ? remaining - (installment * (count - 1)) : installment;
      rows.push(`
        <tr>
          <td>${index + 1}</td>
          <td>${dueDate.toLocaleDateString('en-UG', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
          <td>${formatUGX(dueAmount)}</td>
          <td><span class="status-pill status-pending">Upcoming</span></td>
        </tr>
      `);
    }

    body.innerHTML = rows.join('');
    meta.textContent = `${mode.toUpperCase()} mode: ${count} installments remaining at approx ${formatUGX(installment)} each.`;
  }

  modeSelect.addEventListener('change', () => render(modeSelect.value));
  render(modeSelect.value);
}

function hydratePayNow() {
  const amountInput = document.getElementById('paymentAmount');
  const newBalance = document.getElementById('newBalance');
  const paidAfter = document.getElementById('paidAfter');
  const remainAfter = document.getElementById('remainAfter');
  const meter = document.getElementById('payNowMeter');
  const form = document.getElementById('payNowForm');
  if (!amountInput || !form) return;

  const remaining = customerLoan.totalPrice - customerLoan.paid;
  document.getElementById('currentOutstanding').textContent = formatUGX(remaining);

  function recalc() {
    const amount = Number(amountInput.value || 0);
    const simulatedPaid = Math.min(customerLoan.paid + amount, customerLoan.totalPrice);
    const simulatedRemaining = Math.max(customerLoan.totalPrice - simulatedPaid, 0);
    const percent = Math.round((simulatedPaid / customerLoan.totalPrice) * 100);

    paidAfter.textContent = formatUGX(simulatedPaid);
    remainAfter.textContent = formatUGX(simulatedRemaining);
    newBalance.textContent = formatUGX(simulatedRemaining);
    meter.style.width = `${percent}%`;
    meter.textContent = `${percent}%`;
  }

  amountInput.addEventListener('input', recalc);
  recalc();

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const network = document.getElementById('paymentNetwork').value;
    const phone = document.getElementById('paymentPhone').value.trim();
    const amount = Number(amountInput.value || 0);

    if (!network || !phone || amount <= 0) {
      showAlert('alertArea', 'danger', 'Complete network, phone number, and payment amount to continue.');
      return;
    }

    showAlert('alertArea', 'success', `Payment request sent to ${phone} on ${network}. Approve prompt to complete ${formatUGX(amount)}.`);
    form.reset();
    recalc();
  });
}

function hydrateHistory() {
  const wrap = document.getElementById('historyTimeline');
  if (!wrap) return;

  const entries = [
    { date: '26 Feb 2026', amount: 45000, tx: 'MTN894572', state: 'success', text: 'Payment completed successfully.' },
    { date: '12 Feb 2026', amount: 45000, tx: 'AIR334109', state: 'pending', text: 'Awaiting mobile money confirmation.' },
    { date: '05 Feb 2026', amount: 45000, tx: 'MTN771244', state: 'failed', text: 'Failed due to insufficient wallet balance.' }
  ];

  wrap.innerHTML = entries.map(entry => `
    <div class="timeline-item ${entry.state}">
      <div class="d-flex justify-content-between"><strong>${entry.date}</strong><span>${formatUGX(entry.amount)}</span></div>
      <div class="small text-muted">Tx: ${entry.tx} · ${entry.text}</div>
    </div>
  `).join('');
}

function initCustomerPages() {
  hydrateHome();
  renderBrowsePhones();
  hydrateApplyFromSelection();
  hydrateSchedule();
  hydratePayNow();
  hydrateHistory();
  removeSidebarMenu();
  injectMobileBottomNav();
}

function removeSidebarMenu() {
  const path = window.location.pathname.replace('\\', '/').toLowerCase();
  if (!path.includes('/pages/customer/')) return;

  const sidebar = document.querySelector('.sidebar-card');
  if (sidebar) sidebar.remove();
}

function injectMobileBottomNav() {
  const path = window.location.pathname.replace('\\', '/').toLowerCase();
  if (!path.includes('/pages/customer/')) return;
  if (path.endsWith('/register-login.html')) return;

  const fileName = path.split('/').pop() || 'home.html';
  const items = [
    { file: 'home.html', label: 'Home', icon: 'fa-house', href: 'home.html' },
    { file: 'browse.html', label: 'Products', icon: 'fa-mobile-screen', href: 'browse.html' },
    { file: 'pay-now.html', label: 'Payment', icon: 'fa-wallet', href: 'pay-now.html' },
    { file: 'support.html', label: 'Help', icon: 'fa-circle-question', href: 'support.html' },
    { file: 'more.html', label: 'More', icon: 'fa-table-cells-large', href: 'more.html' }
  ];

  const nav = document.createElement('nav');
  nav.className = 'mobile-bottom-nav';
  nav.innerHTML = items.map(item => `
    <a href="${item.href}" class="${item.file === fileName ? 'active' : ''}">
      <i class="fa-solid ${item.icon}"></i>
      <span>${item.label}</span>
    </a>
  `).join('');

  document.body.classList.add('has-mobile-nav');
  document.body.appendChild(nav);
}

document.addEventListener('DOMContentLoaded', initCustomerPages);
