document.addEventListener('DOMContentLoaded', () => {
  const records = {
    'app-001': {
      appId: 'APP-001',
      name: 'Amanya Grace',
      score: '72',
      status: 'Under Review',
      phone: 'iPhone 11',
      deposit: 'UGX 350,000',
      tenor: '20 Weeks',
      income: 'UGX 1,900,000',
      guarantors: '2 verified',
      kyc: 'National ID + selfie verified',
      history: [
        'Previous financed device: Samsung A13 (closed).',
        'On-time payment rate: 91% over last cycle.',
        'No fraud flags from device lock reports.',
        'Last support ticket: resolved in 24 hours.'
      ],
      timeline: [
        { type: 'success', text: 'Submitted: 02 Mar 2026, 09:12' },
        { type: 'success', text: 'KYC Verified: 02 Mar 2026, 09:20' },
        { type: 'pending', text: 'Scoring Complete: 02 Mar 2026, 09:26 - awaiting officer review' }
      ],
      logs: [
        ['09:26', 'System', 'Score Generated', 'Score 72, confidence high.'],
        ['09:34', 'Loan Officer One', 'Manual Review', 'Deposit and guarantor checks passed.']
      ]
    },
    'app-002': {
      appId: 'APP-002',
      name: 'Mukasa Peter',
      score: '58',
      status: 'Escalated Review',
      phone: 'Samsung A15',
      deposit: 'UGX 150,000',
      tenor: '24 Weeks',
      income: 'UGX 1,050,000',
      guarantors: '1 verified',
      kyc: 'National ID verified, address pending',
      history: [
        'No previous device-finance cycle.',
        'Utility bill payments show irregular pattern.',
        'Support interaction: identity clarification requested.'
      ],
      timeline: [
        { type: 'success', text: 'Submitted: 01 Mar 2026, 16:05' },
        { type: 'pending', text: 'KYC Partially Verified: 01 Mar 2026, 16:18' },
        { type: 'pending', text: 'Escalated to second reviewer: 01 Mar 2026, 16:34' }
      ],
      logs: [
        ['16:18', 'System', 'KYC Partial', 'Address proof required.'],
        ['16:34', 'Loan Officer One', 'Escalated', 'Need additional affordability checks.']
      ]
    },
    'app-003': {
      appId: 'APP-003',
      name: 'Namata Ruth',
      score: '81',
      status: 'Ready for Approval',
      phone: 'Tecno Spark 20',
      deposit: 'UGX 420,000',
      tenor: '18 Weeks',
      income: 'UGX 2,400,000',
      guarantors: '2 verified',
      kyc: 'All checks completed',
      history: [
        'Previous cycle closed early with full repayment.',
        'On-time payment rate: 97%.',
        'No compliance or fraud alerts on account.'
      ],
      timeline: [
        { type: 'success', text: 'Submitted: 02 Mar 2026, 08:41' },
        { type: 'success', text: 'KYC Verified: 02 Mar 2026, 08:49' },
        { type: 'success', text: 'Scoring Complete: 02 Mar 2026, 08:53 - high confidence' }
      ],
      logs: [
        ['08:53', 'System', 'Score Generated', 'Score 81, confidence high.'],
        ['09:02', 'Loan Officer One', 'Pre-approval Review', 'All policy checks passed.']
      ]
    }
  };

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || 'app-001';
  const record = records[id] || records['app-001'];

  const setText = (elementId, value) => {
    const el = document.getElementById(elementId);
    if (el) el.textContent = value;
  };

  setText('detailAppId', record.appId);
  setText('detailName', record.name);
  setText('detailScore', record.score);
  setText('detailStatus', record.status);
  setText('detailPhone', record.phone);
  setText('detailDeposit', record.deposit);
  setText('detailTenor', record.tenor);
  setText('detailIncome', record.income);
  setText('detailGuarantors', record.guarantors);
  setText('detailKyc', record.kyc);

  const historyList = document.getElementById('detailHistoryList');
  if (historyList) {
    historyList.innerHTML = record.history.map(item => `<li>${item}</li>`).join('');
  }

  const timeline = document.getElementById('detailTimeline');
  if (timeline) {
    timeline.innerHTML = record.timeline
      .map(item => `<div class="timeline-item ${item.type}"><strong>${item.text.split(':')[0]}:</strong> ${item.text.substring(item.text.indexOf(':') + 1).trim()}</div>`)
      .join('');
  }

  const logsBody = document.getElementById('detailLogsBody');
  if (logsBody) {
    logsBody.innerHTML = record.logs
      .map(log => `<tr><td>${log[0]}</td><td>${log[1]}</td><td>${log[2]}</td><td>${log[3]}</td></tr>`)
      .join('');
  }
});
