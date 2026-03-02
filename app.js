const DEMO_PASSWORD = 'password123';

const users = {
  user1: { name: 'User One', role: 'customer' },
  'test1@gmail.com': { name: 'Test Vendor', role: 'vendor' },
  admin1: { name: 'Admin One', role: 'admin' },
  financier1: { name: 'Financier One', role: 'financier' }
};

const menuConfig = {
  customer: [
    { id: 'home', label: 'Home Dashboard', icon: 'fa-house' },
    { id: 'browse', label: 'Browse Phones', icon: 'fa-mobile-screen' },
    { id: 'apply', label: 'Apply Financing', icon: 'fa-file-signature' },
    { id: 'schedule', label: 'Payment Schedule', icon: 'fa-calendar-days' },
    { id: 'history', label: 'Payment History', icon: 'fa-clock-rotate-left' },
    { id: 'support', label: 'Support Desk', icon: 'fa-headset' }
  ],
  vendor: [
    { id: 'home', label: 'Vendor Home', icon: 'fa-store' },
    { id: 'upload', label: 'Upload Devices', icon: 'fa-upload' },
    { id: 'orders', label: 'Orders Tracking', icon: 'fa-truck-fast' },
    { id: 'delivery', label: 'Verify Delivery', icon: 'fa-circle-check' }
  ],
  financier: [
    { id: 'applications', label: 'Applications', icon: 'fa-folder-open' },
    { id: 'approval', label: 'Loan Approval', icon: 'fa-check-double' },
    { id: 'repayments', label: 'Repayment Monitoring', icon: 'fa-chart-line' },
    { id: 'analytics', label: 'Risk Analytics', icon: 'fa-chart-pie' }
  ],
  admin: [
    { id: 'monitoring', label: 'System Monitoring', icon: 'fa-gauge-high' },
    { id: 'fraud', label: 'Fraud Alerts', icon: 'fa-triangle-exclamation' },
    { id: 'users', label: 'User Management', icon: 'fa-users-gear' },
    { id: 'devices', label: 'Device Tracking', icon: 'fa-shield-halved' }
  ]
};

let currentSession = null;

const refs = {
  loginView: document.getElementById('loginView'),
  dashboardView: document.getElementById('dashboardView'),
  sessionInfo: document.getElementById('sessionInfo'),
  activeUser: document.getElementById('activeUser'),
  roleBadge: document.getElementById('roleBadge'),
  menuList: document.getElementById('menuList'),
  dashboardTitle: document.getElementById('dashboardTitle'),
  dashboardContent: document.getElementById('dashboardContent'),
  loginForm: document.getElementById('loginForm'),
  identifier: document.getElementById('identifier'),
  password: document.getElementById('password'),
  togglePassword: document.getElementById('togglePassword'),
  logoutBtn: document.getElementById('logoutBtn'),
  alertArea: document.getElementById('alertArea')
};

refs.loginForm.addEventListener('submit', onLoginSubmit);
refs.togglePassword.addEventListener('click', togglePasswordVisibility);
refs.logoutBtn.addEventListener('click', logout);

function onLoginSubmit(event) {
  event.preventDefault();
  clearAlerts();

  const identifier = refs.identifier.value.trim();
  const password = refs.password.value;

  let valid = true;

  if (!identifier) {
    refs.identifier.classList.add('is-invalid');
    valid = false;
  } else {
    refs.identifier.classList.remove('is-invalid');
  }

  if (!password || password.length < 8) {
    refs.password.classList.add('is-invalid');
    valid = false;
  } else {
    refs.password.classList.remove('is-invalid');
  }

  if (!valid) {
    showAlert('danger', 'Please correct the highlighted fields.');
    return;
  }

  const matchedUser = users[identifier.toLowerCase()] || users[identifier];

  if (!matchedUser) {
    showAlert('danger', 'User not found. Try one of the demo accounts shown on login.');
    return;
  }

  if (password !== DEMO_PASSWORD) {
    showAlert('danger', 'Invalid password. Demo password is password123.');
    return;
  }

  currentSession = {
    identifier,
    ...matchedUser,
    activePage: menuConfig[matchedUser.role][0].id
  };

  renderDashboard();
  showAlert('success', `Welcome ${matchedUser.name}. You are in ${matchedUser.role} mode.`);
}

function togglePasswordVisibility() {
  const isPassword = refs.password.type === 'password';
  refs.password.type = isPassword ? 'text' : 'password';
  refs.togglePassword.innerHTML = isPassword
    ? '<i class="fa-regular fa-eye-slash"></i>'
    : '<i class="fa-regular fa-eye"></i>';
}

function renderDashboard() {
  if (!currentSession) return;

  refs.loginView.classList.add('d-none');
  refs.dashboardView.classList.remove('d-none');
  refs.sessionInfo.classList.remove('d-none');

  refs.activeUser.textContent = `${currentSession.name} (${currentSession.identifier})`;
  refs.roleBadge.textContent = currentSession.role.toUpperCase();

  const menuItems = menuConfig[currentSession.role];
  refs.menuList.innerHTML = menuItems.map(item => `
    <button data-page="${item.id}" class="list-group-item list-group-item-action ${item.id === currentSession.activePage ? 'active' : ''}">
      <i class="fa-solid ${item.icon} me-2"></i>${item.label}
    </button>
  `).join('');

  refs.menuList.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      currentSession.activePage = btn.dataset.page;
      renderDashboard();
    });
  });

  const activeMenu = menuItems.find(item => item.id === currentSession.activePage);
  refs.dashboardTitle.textContent = activeMenu.label;
  refs.dashboardContent.innerHTML = buildScreen(currentSession.role, currentSession.activePage);
  wireDynamicActions();
}

function buildScreen(role, page) {
  const key = `${role}:${page}`;
  const screens = {
    'customer:home': customerHome(),
    'customer:browse': customerBrowse(),
    'customer:apply': customerApply(),
    'customer:schedule': customerSchedule(),
    'customer:history': customerHistory(),
    'customer:support': customerSupport(),
    'vendor:home': vendorHome(),
    'vendor:upload': vendorUpload(),
    'vendor:orders': vendorOrders(),
    'vendor:delivery': vendorDelivery(),
    'financier:applications': financierApplications(),
    'financier:approval': financierApproval(),
    'financier:repayments': financierRepayments(),
    'financier:analytics': financierAnalytics(),
    'admin:monitoring': adminMonitoring(),
    'admin:fraud': adminFraud(),
    'admin:users': adminUsers(),
    'admin:devices': adminDevices()
  };

  return screens[key] || '<p class="text-muted">Screen not available.</p>';
}

function wireDynamicActions() {
  document.querySelectorAll('[data-action="mock-submit"]').forEach(button => {
    button.addEventListener('click', () => {
      const formId = button.getAttribute('data-form-id');
      const form = document.getElementById(formId);
      if (!form) return;

      const requiredFields = Array.from(form.querySelectorAll('[required]'));
      let isValid = true;
      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          field.classList.add('is-invalid');
          isValid = false;
        } else {
          field.classList.remove('is-invalid');
        }
      });

      if (!isValid) {
        showAlert('danger', 'Submission failed: please complete all required fields.');
        return;
      }

      showAlert('success', 'Form submitted successfully in prototype mode.');
      form.reset();
    });
  });
}

function logout() {
  currentSession = null;
  refs.loginForm.reset();
  refs.loginView.classList.remove('d-none');
  refs.dashboardView.classList.add('d-none');
  refs.sessionInfo.classList.add('d-none');
  refs.menuList.innerHTML = '';
  refs.dashboardContent.innerHTML = '';
  clearAlerts();
  showAlert('info', 'You have been logged out.');
}

function showAlert(type, message) {
  refs.alertArea.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `;
}

function clearAlerts() {
  refs.alertArea.innerHTML = '';
}

function metricsRow(metrics) {
  return `
    <div class="row g-3 mb-3">
      ${metrics.map(metric => `
        <div class="col-md-6 col-xl-3">
          <div class="p-3 metric-card h-100">
            <small class="text-muted d-block">${metric.label}</small>
            <div class="metric-value">${metric.value}</div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function customerHome() {
  return `
    ${metricsRow([
      { label: 'Outstanding Balance', value: 'UGX 480,000' },
      { label: 'Next Payment Date', value: '05 Mar 2026' },
      { label: 'Account Status', value: 'Active' },
      { label: 'Support Tickets', value: '1 Open' }
    ])}
    <div class="d-flex gap-2">
      <button class="btn btn-theme-orange">Pay Now</button>
      <button class="btn btn-outline-secondary">Contact Support</button>
    </div>
  `;
}

function customerBrowse() {
  return `
    <div class="mb-3 row g-2">
      <div class="col-md-4"><input class="form-control" placeholder="Price range"></div>
      <div class="col-md-4"><input class="form-control" placeholder="Brand"></div>
      <div class="col-md-4"><input class="form-control" placeholder="Battery / Camera"></div>
    </div>
    <div class="table-responsive">
      <table class="table align-middle">
        <thead>
          <tr><th>Model</th><th>Deposit</th><th>Weekly</th><th>Duration</th><th></th></tr>
        </thead>
        <tbody>
          <tr><td>Samsung A15</td><td>UGX 180,000</td><td>UGX 45,000</td><td>20 weeks</td><td><button class="btn btn-sm btn-theme-orange">Apply Now</button></td></tr>
          <tr><td>Redmi Note 13</td><td>UGX 160,000</td><td>UGX 42,000</td><td>20 weeks</td><td><button class="btn btn-sm btn-theme-orange">Apply Now</button></td></tr>
          <tr><td>Tecno Camon 30</td><td>UGX 140,000</td><td>UGX 35,000</td><td>22 weeks</td><td><button class="btn btn-sm btn-theme-orange">Apply Now</button></td></tr>
        </tbody>
      </table>
    </div>
  `;
}

function customerApply() {
  return `
    <form id="customerApplyForm" novalidate>
      <div class="row g-3">
        <div class="col-md-4">
          <label class="form-label">Payment Plan</label>
          <select class="form-select" required>
            <option value="">Choose...</option>
            <option>Daily</option><option>Weekly</option><option>Monthly</option>
          </select>
          <div class="invalid-feedback">Required</div>
        </div>
        <div class="col-md-4">
          <label class="form-label">Deposit Amount</label>
          <input class="form-control" required placeholder="UGX amount">
          <div class="invalid-feedback">Required</div>
        </div>
        <div class="col-md-4">
          <label class="form-label">Guarantor Name</label>
          <input class="form-control" required placeholder="1-2 guarantors">
          <div class="invalid-feedback">Required</div>
        </div>
        <div class="col-md-6">
          <label class="form-label">National ID Number</label>
          <input class="form-control" required>
          <div class="invalid-feedback">Required</div>
        </div>
        <div class="col-md-6">
          <label class="form-label">Selfie Upload (mock)</label>
          <input type="file" class="form-control" required>
          <div class="invalid-feedback">Required</div>
        </div>
      </div>
      <p class="form-note mt-3">Validation and error reporting are simulated on the client side for this prototype.</p>
      <button type="button" data-action="mock-submit" data-form-id="customerApplyForm" class="btn btn-theme-orange">Submit Application</button>
    </form>
  `;
}

function customerSchedule() {
  return `
    ${metricsRow([
      { label: 'Total Price', value: 'UGX 1,200,000' },
      { label: 'Amount Paid', value: 'UGX 720,000' },
      { label: 'Balance Remaining', value: 'UGX 480,000' },
      { label: 'Current Plan', value: 'Weekly' }
    ])}
    <ul class="list-group">
      <li class="list-group-item d-flex justify-content-between"><span>05 Mar 2026</span><span class="status-pill status-pending">Due UGX 45,000</span></li>
      <li class="list-group-item d-flex justify-content-between"><span>12 Mar 2026</span><span class="status-pill status-pending">Due UGX 45,000</span></li>
      <li class="list-group-item d-flex justify-content-between"><span>19 Mar 2026</span><span class="status-pill status-pending">Due UGX 45,000</span></li>
    </ul>
  `;
}

function customerHistory() {
  return `
    <div class="table-responsive">
      <table class="table">
        <thead><tr><th>Date</th><th>Amount</th><th>Transaction ID</th><th>Status</th></tr></thead>
        <tbody>
          <tr><td>26 Feb 2026</td><td>UGX 45,000</td><td>MTN894572</td><td><span class="status-pill status-active">Successful</span></td></tr>
          <tr><td>19 Feb 2026</td><td>UGX 45,000</td><td>AIR334109</td><td><span class="status-pill status-active">Successful</span></td></tr>
          <tr><td>12 Feb 2026</td><td>UGX 45,000</td><td>MTN778144</td><td><span class="status-pill status-pending">Pending</span></td></tr>
        </tbody>
      </table>
    </div>
    <button class="btn btn-outline-secondary">Download Receipt</button>
  `;
}

function customerSupport() {
  return `
    <div class="row g-3">
      <div class="col-md-6"><button class="btn btn-outline-secondary w-100">Submit Complaint</button></div>
      <div class="col-md-6"><button class="btn btn-outline-success w-100">WhatsApp Support</button></div>
      <div class="col-md-6"><button class="btn btn-outline-primary w-100">Call Support</button></div>
      <div class="col-md-6"><button class="btn btn-outline-dark w-100">FAQs</button></div>
    </div>
  `;
}

function vendorHome() {
  return metricsRow([
    { label: 'Phones Listed', value: '148' },
    { label: 'Pending Delivery', value: '23' },
    { label: 'Completed Sales', value: '412' },
    { label: 'Earnings', value: 'UGX 34.2M' }
  ]);
}

function vendorUpload() {
  return `
    <form id="vendorUploadForm" novalidate>
      <div class="row g-3">
        <div class="col-md-4"><label class="form-label">Phone Model</label><input class="form-control" required><div class="invalid-feedback">Required</div></div>
        <div class="col-md-4"><label class="form-label">Price</label><input class="form-control" required><div class="invalid-feedback">Required</div></div>
        <div class="col-md-4"><label class="form-label">Stock</label><input class="form-control" required><div class="invalid-feedback">Required</div></div>
        <div class="col-md-6"><label class="form-label">IMEI</label><input class="form-control" required><div class="invalid-feedback">Required</div></div>
        <div class="col-md-6"><label class="form-label">Image Upload</label><input type="file" class="form-control" required><div class="invalid-feedback">Required</div></div>
        <div class="col-12"><label class="form-label">Description</label><textarea class="form-control" rows="3" required></textarea><div class="invalid-feedback">Required</div></div>
      </div>
      <button type="button" data-action="mock-submit" data-form-id="vendorUploadForm" class="btn btn-theme-orange mt-3">Save Device</button>
    </form>
  `;
}

function vendorOrders() {
  return `
    <div class="table-responsive">
      <table class="table align-middle">
        <thead><tr><th>Customer</th><th>Phone</th><th>Location</th><th>Order Date</th><th>Status</th></tr></thead>
        <tbody>
          <tr><td>Nabirye Sarah</td><td>Samsung A15</td><td>Kampala</td><td>01 Mar 2026</td><td>Pending</td></tr>
          <tr><td>Kato Brian</td><td>Redmi Note 13</td><td>Wakiso</td><td>28 Feb 2026</td><td>Ready</td></tr>
          <tr><td>Atuhaire James</td><td>Tecno Camon 30</td><td>Mbarara</td><td>27 Feb 2026</td><td>Delivered</td></tr>
        </tbody>
      </table>
    </div>
  `;
}

function vendorDelivery() {
  return `
    <form id="vendorDeliveryForm" novalidate>
      <div class="row g-3">
        <div class="col-md-6"><label class="form-label">Customer Name</label><input class="form-control" required><div class="invalid-feedback">Required</div></div>
        <div class="col-md-6"><label class="form-label">Order ID</label><input class="form-control" required><div class="invalid-feedback">Required</div></div>
        <div class="col-md-6"><label class="form-label">Delivery Photo</label><input type="file" class="form-control" required><div class="invalid-feedback">Required</div></div>
        <div class="col-md-6"><label class="form-label">Customer Signature (optional)</label><input class="form-control"></div>
      </div>
      <button type="button" data-action="mock-submit" data-form-id="vendorDeliveryForm" class="btn btn-theme-orange mt-3">Confirm Delivery</button>
    </form>
  `;
}

function financierApplications() {
  return `
    <div class="table-responsive">
      <table class="table">
        <thead><tr><th>Customer</th><th>Phone</th><th>Credit Score</th><th>Deposit</th><th>Action</th></tr></thead>
        <tbody>
          <tr><td>Amanya Grace</td><td>iPhone 11</td><td>72</td><td>UGX 350,000</td><td><button class="btn btn-sm btn-success">Approve</button> <button class="btn btn-sm btn-danger">Reject</button></td></tr>
          <tr><td>Mukasa Peter</td><td>Samsung A15</td><td>58</td><td>UGX 150,000</td><td><button class="btn btn-sm btn-success">Approve</button> <button class="btn btn-sm btn-danger">Reject</button></td></tr>
        </tbody>
      </table>
    </div>
  `;
}

function financierApproval() {
  return metricsRow([
    { label: 'Payment Plan', value: 'Weekly - 20w' },
    { label: 'Risk Score', value: 'Medium' },
    { label: 'Guarantor Count', value: '2' },
    { label: 'Decision', value: 'Pending' }
  ]) + '<button class="btn btn-success me-2">Approve Financing</button><button class="btn btn-outline-danger">Decline</button>';
}

function financierRepayments() {
  return metricsRow([
    { label: 'Active Loans', value: '1,324' },
    { label: 'Overdue Accounts', value: '187' },
    { label: 'On-time Rate', value: '85.8%' },
    { label: 'Collection Today', value: 'UGX 78M' }
  ]);
}

function financierAnalytics() {
  return `
    <div class="row g-3">
      <div class="col-md-6"><div class="p-3 metric-card"><h3 class="h6 section-title">Default Rates</h3><p class="mb-0">Tier A: 3.2%, Tier B: 7.6%, Tier C: 14.1%</p></div></div>
      <div class="col-md-6"><div class="p-3 metric-card"><h3 class="h6 section-title">Payment Trends</h3><p class="mb-0">Best repayment window: Days 1-5 after salary/mobile float cycles.</p></div></div>
      <div class="col-md-6"><div class="p-3 metric-card"><h3 class="h6 section-title">Customer Performance</h3><p class="mb-0">SME and boda segments show highest completion rates.</p></div></div>
      <div class="col-md-6"><div class="p-3 metric-card"><h3 class="h6 section-title">Risk Levels</h3><p class="mb-0">22% high-risk accounts flagged for close monitoring.</p></div></div>
    </div>
  `;
}

function adminMonitoring() {
  return metricsRow([
    { label: 'Active Users', value: '12,445' },
    { label: 'Active Loans', value: '5,229' },
    { label: 'Daily Payments', value: 'UGX 243M' },
    { label: 'Pending Approvals', value: '319' }
  ]);
}

function adminFraud() {
  return `
    <ul class="list-group mb-3">
      <li class="list-group-item d-flex justify-content-between"><span>Multiple accounts using same NIN</span><span class="status-pill status-overdue">High</span></li>
      <li class="list-group-item d-flex justify-content-between"><span>Suspicious IMEI duplicates</span><span class="status-pill status-pending">Medium</span></li>
      <li class="list-group-item d-flex justify-content-between"><span>Unusual payment reversals</span><span class="status-pill status-pending">Medium</span></li>
    </ul>
    <div class="d-flex gap-2"><button class="btn btn-outline-danger">Suspend Account</button><button class="btn btn-theme-orange">Review Details</button></div>
  `;
}

function adminUsers() {
  return `
    <div class="table-responsive">
      <table class="table">
        <thead><tr><th>User</th><th>Role</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          <tr><td>User One</td><td>Customer</td><td>Active</td><td><button class="btn btn-sm btn-outline-secondary">Suspend</button></td></tr>
          <tr><td>Test Vendor</td><td>Vendor</td><td>Pending</td><td><button class="btn btn-sm btn-success">Approve</button></td></tr>
          <tr><td>Financier One</td><td>Financier</td><td>Active</td><td><button class="btn btn-sm btn-outline-primary">Manage</button></td></tr>
        </tbody>
      </table>
    </div>
  `;
}

function adminDevices() {
  return `
    <div class="table-responsive">
      <table class="table">
        <thead><tr><th>IMEI</th><th>Customer</th><th>Lock Status</th><th>Payment Status</th><th>Action</th></tr></thead>
        <tbody>
          <tr><td>356789101234567</td><td>Nabirye Sarah</td><td>Unlocked</td><td>Up to date</td><td><button class="btn btn-sm btn-outline-danger">Lock</button></td></tr>
          <tr><td>352233445566778</td><td>Mukasa Peter</td><td>Locked</td><td>Overdue</td><td><button class="btn btn-sm btn-outline-success">Unlock</button></td></tr>
        </tbody>
      </table>
    </div>
  `;
}
