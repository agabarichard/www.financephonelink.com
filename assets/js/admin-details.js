function queryParam(key) {
  const params = new URLSearchParams(window.location.search);
  return params.get(key);
}

const customerProfiles = {
  'nabirye-sarah': {
    name: 'Nabirye Sarah', gender: 'Female', phone: '+256 77X XXX XXX', nin: 'CF12*******UG',
    submittedDate: '28 Feb 2026', district: 'Kampala', location: 'Kisaasi, Kampala',
    preferredDevice: 'Samsung A15', supplier: 'Kampala Devices Ltd',
    outstanding: 'UGX 244,480', nextDue: '05 Mar 2026', risk: 'At Risk',
    guarantor: 'Kato Brian (+256 75X XXX XXX)',
    tickets: ['Phone locked after payment', 'Delay in SMS receipt confirmation'],
    payments: ['26 Feb 2026 - UGX 45,000 (Success)', '19 Feb 2026 - UGX 45,000 (Pending)', '12 Feb 2026 - UGX 45,000 (Success)']
  },
  'kato-brian': {
    name: 'Kato Brian', gender: 'Male', phone: '+256 75X XXX XXX', nin: 'CM21*******UG',
    submittedDate: '25 Feb 2026', district: 'Wakiso', location: 'Nansana, Wakiso',
    preferredDevice: 'Redmi Note 13', supplier: 'Smart Hub Uganda',
    outstanding: 'UGX 198,000', nextDue: '08 Mar 2026', risk: 'Healthy',
    guarantor: 'Nabirye Sarah (+256 77X XXX XXX)',
    tickets: ['Installment date change request'],
    payments: ['25 Feb 2026 - UGX 52,000 (Success)', '18 Feb 2026 - UGX 52,000 (Success)']
  },
  'atuhaire-james': {
    name: 'Atuhaire James', gender: 'Male', phone: '+256 70X XXX XXX', nin: 'CM98*******UG',
    submittedDate: '20 Feb 2026', district: 'Mbarara', location: 'Kakoba, Mbarara',
    preferredDevice: 'Tecno Camon 30', supplier: 'Mbarara Digital',
    outstanding: 'UGX 355,000', nextDue: '03 Mar 2026', risk: 'Overdue',
    guarantor: 'Asiimwe Grace (+256 78X XXX XXX)',
    tickets: ['How to download receipt?'],
    payments: ['21 Feb 2026 - UGX 39,000 (Success)', '14 Feb 2026 - UGX 39,000 (Failed)']
  }
};

const vendorProfiles = {
  'kampala-devices': {
    name: 'Kampala Devices Ltd', contact: '+256 77X XXX XXX', email: 'sales@kampaladevices.ug',
    submittedDate: '21 Feb 2026', region: 'Central', address: 'Ntinda, Kampala',
    listedDevices: '245', activeOrders: '63', collections: 'UGX 24M', status: 'Good',
    popularModels: ['Samsung A15', 'Redmi Note 13', 'Tecno Camon 30'],
    customers: ['Nabirye Sarah', 'Musa Daniel', 'Nakato Joan'],
    payoutHistory: ['26 Feb - UGX 3.4M', '19 Feb - UGX 2.9M', '12 Feb - UGX 3.1M']
  },
  'smart-hub': {
    name: 'Smart Hub Uganda', contact: '+256 75X XXX XXX', email: 'ops@smarthub.ug',
    submittedDate: '15 Feb 2026', region: 'Central', address: 'Najjera, Wakiso',
    listedDevices: '198', activeOrders: '52', collections: 'UGX 19M', status: 'Watchlist',
    popularModels: ['Redmi Note 13', 'Infinix Note 40', 'Samsung A15'],
    customers: ['Kato Brian', 'Ainomugisha Joy'],
    payoutHistory: ['25 Feb - UGX 2.5M', '18 Feb - UGX 2.2M', '11 Feb - UGX 2.0M']
  },
  'mbarara-digital': {
    name: 'Mbarara Digital', contact: '+256 70X XXX XXX', email: 'support@mbararadigital.ug',
    submittedDate: '12 Feb 2026', region: 'Western', address: 'Mbarara Town',
    listedDevices: '122', activeOrders: '31', collections: 'UGX 12M', status: 'Good',
    popularModels: ['Tecno Camon 30', 'Infinix Smart 8'],
    customers: ['Atuhaire James', 'Mwebesa Peter'],
    payoutHistory: ['24 Feb - UGX 1.4M', '17 Feb - UGX 1.2M', '10 Feb - UGX 1.0M']
  }
};

function renderCustomerProfile() {
  const container = document.getElementById('customerDetailContainer');
  if (!container) return;

  const id = queryParam('id');
  const profile = customerProfiles[id];
  if (!profile) {
    container.innerHTML = '<div class="col-12"><div class="alert alert-warning">Customer details not found.</div></div>';
    return;
  }

  container.innerHTML = `
    <div class="col-lg-6"><div class="screen-card p-3 h-100"><h3 class="h6 text-theme-green">Identity & Submission</h3>
      <table class="table table-sm mb-0">
        <tr><th>Name</th><td>${profile.name}</td></tr>
        <tr><th>Gender</th><td>${profile.gender}</td></tr>
        <tr><th>Phone</th><td>${profile.phone}</td></tr>
        <tr><th>NIN</th><td>${profile.nin}</td></tr>
        <tr><th>Submitted Date</th><td>${profile.submittedDate}</td></tr>
        <tr><th>District</th><td>${profile.district}</td></tr>
        <tr><th>Live Location</th><td>${profile.location}</td></tr>
      </table>
    </div></div>
    <div class="col-lg-6"><div class="screen-card p-3 h-100"><h3 class="h6 text-theme-green">Loan & Device</h3>
      <table class="table table-sm mb-0">
        <tr><th>Preferred Device</th><td>${profile.preferredDevice}</td></tr>
        <tr><th>Supplier</th><td>${profile.supplier}</td></tr>
        <tr><th>Outstanding</th><td>${profile.outstanding}</td></tr>
        <tr><th>Next Due</th><td>${profile.nextDue}</td></tr>
        <tr><th>Risk</th><td>${profile.risk}</td></tr>
        <tr><th>Guarantor</th><td>${profile.guarantor}</td></tr>
      </table>
    </div></div>
    <div class="col-lg-6"><div class="screen-card p-3 h-100"><h3 class="h6 text-theme-green">Payment History</h3><ul class="small mb-0">${profile.payments.map(item => `<li>${item}</li>`).join('')}</ul></div></div>
    <div class="col-lg-6"><div class="screen-card p-3 h-100"><h3 class="h6 text-theme-green">Help Desk Tickets</h3><ul class="small mb-0">${profile.tickets.map(item => `<li>${item}</li>`).join('')}</ul></div></div>
  `;
}

function renderVendorProfile() {
  const container = document.getElementById('vendorDetailContainer');
  if (!container) return;

  const id = queryParam('id');
  const profile = vendorProfiles[id];
  if (!profile) {
    container.innerHTML = '<div class="col-12"><div class="alert alert-warning">Vendor details not found.</div></div>';
    return;
  }

  container.innerHTML = `
    <div class="col-lg-6"><div class="screen-card p-3 h-100"><h3 class="h6 text-theme-green">Vendor Profile</h3>
      <table class="table table-sm mb-0">
        <tr><th>Name</th><td>${profile.name}</td></tr>
        <tr><th>Contact</th><td>${profile.contact}</td></tr>
        <tr><th>Email</th><td>${profile.email}</td></tr>
        <tr><th>Submitted Date</th><td>${profile.submittedDate}</td></tr>
        <tr><th>Region</th><td>${profile.region}</td></tr>
        <tr><th>Address</th><td>${profile.address}</td></tr>
      </table>
    </div></div>
    <div class="col-lg-6"><div class="screen-card p-3 h-100"><h3 class="h6 text-theme-green">Performance</h3>
      <table class="table table-sm mb-0">
        <tr><th>Listed Devices</th><td>${profile.listedDevices}</td></tr>
        <tr><th>Active Orders</th><td>${profile.activeOrders}</td></tr>
        <tr><th>Collections</th><td>${profile.collections}</td></tr>
        <tr><th>Status</th><td>${profile.status}</td></tr>
      </table>
    </div></div>
    <div class="col-lg-6"><div class="screen-card p-3 h-100"><h3 class="h6 text-theme-green">Popular Models</h3><ul class="small mb-0">${profile.popularModels.map(item => `<li>${item}</li>`).join('')}</ul></div></div>
    <div class="col-lg-6"><div class="screen-card p-3 h-100"><h3 class="h6 text-theme-green">Customers & Payouts</h3><p class="small mb-1"><strong>Customers</strong></p><ul class="small mb-2">${profile.customers.map(item => `<li>${item}</li>`).join('')}</ul><p class="small mb-1"><strong>Payout History</strong></p><ul class="small mb-0">${profile.payoutHistory.map(item => `<li>${item}</li>`).join('')}</ul></div></div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  renderCustomerProfile();
  renderVendorProfile();
});
