// FinFlow - Settings Page Logic

// ─── PROFILE ───────────────────────────────────────────────

function loadProfile() {
  const p = JSON.parse(localStorage.getItem('finflow_profile') || '{}');
  if (p.name)        document.getElementById('user-name').value    = p.name;
  if (p.incomeGoal)  document.getElementById('income-goal').value  = p.incomeGoal;
  if (p.savingsGoal) document.getElementById('savings-goal').value = p.savingsGoal;
}

function saveProfile() {
  const p = {
    name:        document.getElementById('user-name').value,
    incomeGoal:  document.getElementById('income-goal').value,
    savingsGoal: document.getElementById('savings-goal').value
  };
  localStorage.setItem('finflow_profile', JSON.stringify(p));
  const msg = document.getElementById('profile-msg');
  msg.style.display = 'block';
  setTimeout(() => msg.style.display = 'none', 2000);
}

// ─── JSON EXPORT ───────────────────────────────────────────

function exportData() {
  const data = {
    transactions: getTransactions(),
    budgets:      JSON.parse(localStorage.getItem('finflow_budgets') || '{}'),
    profile:      JSON.parse(localStorage.getItem('finflow_profile') || '{}'),
    exportedAt:   new Date().toISOString()
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = 'finflow-backup.json';
  a.click();
}

// ─── PDF EXPORT ────────────────────────────────────────────

function exportPDF() {
  const txns    = getTransactions();
  const income  = txns.filter(t => t.type === 'income').reduce((s,t)  => s + t.amount, 0);
  const expense = txns.filter(t => t.type === 'expense').reduce((s,t) => s + t.amount, 0);
  const balance = income - expense;

  const rows = txns.map(t => `
    <tr>
      <td>${t.date}</td>
      <td>${getCategoryEmoji(t.category)} ${t.category}</td>
      <td>${t.note || '—'}</td>
      <td style="color:${t.type === 'income' ? '#2e7d32' : '#c62828'}; font-weight:600;">
        ${t.type === 'income' ? '+' : '-'}₹${t.amount.toLocaleString('en-IN')}
      </td>
    </tr>
  `).join('');

  const html = `
    <html>
    <head>
      <title>FinFlow Report</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Arial, sans-serif; padding: 40px; color: #111; }
        h1 { font-size: 28px; font-weight: 900; margin-bottom: 4px; }
        .sub { color: #888; font-size: 13px; margin-bottom: 32px; }
        .summary { display: flex; gap: 20px; margin-bottom: 36px; flex-wrap: wrap; }
        .sum-box {
          padding: 16px 24px;
          border-radius: 10px;
          background: #f5f5f5;
          min-width: 140px;
        }
        .sum-label {
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #888;
          margin-bottom: 6px;
        }
        .sum-val { font-size: 20px; font-weight: 800; }
        .income  { color: #2e7d32; }
        .expense { color: #c62828; }
        h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.1em; color: #888; margin-bottom: 12px; }
        table { width: 100%; border-collapse: collapse; font-size: 13px; }
        th {
          text-align: left;
          padding: 10px 12px;
          background: #f0f0f0;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #666;
        }
        td { padding: 10px 12px; border-bottom: 1px solid #eee; }
        tr:nth-child(even) td { background: #fafafa; }
        .footer {
          margin-top: 48px;
          font-size: 11px;
          color: #bbb;
          text-align: center;
          border-top: 1px solid #eee;
          padding-top: 16px;
        }
        @media print {
          body { padding: 20px; }
        }
      </style>
    </head>
    <body>
      <h1>FinFlow Report</h1>
      <div class="sub">Generated on ${new Date().toLocaleDateString('en-IN', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
      })}</div>

      <div class="summary">
        <div class="sum-box">
          <div class="sum-label">Total Income</div>
          <div class="sum-val income">₹${income.toLocaleString('en-IN')}</div>
        </div>
        <div class="sum-box">
          <div class="sum-label">Total Expenses</div>
          <div class="sum-val expense">₹${expense.toLocaleString('en-IN')}</div>
        </div>
        <div class="sum-box">
          <div class="sum-label">Net Balance</div>
          <div class="sum-val">₹${balance.toLocaleString('en-IN')}</div>
        </div>
        <div class="sum-box">
          <div class="sum-label">Transactions</div>
          <div class="sum-val">${txns.length}</div>
        </div>
      </div>

      <h2>All Transactions</h2>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Note</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          ${rows.length
            ? rows
            : '<tr><td colspan="4" style="text-align:center;color:#aaa;padding:24px">No transactions found.</td></tr>'
          }
        </tbody>
      </table>

      <div class="footer">
        FinFlow &nbsp;·&nbsp; Smart Budget Planner &nbsp;·&nbsp; AWS Cloud Innovation Hackathon — Prompt Builder 2026
      </div>
    </body>
    </html>
  `;

  const win = window.open('', '_blank');
  win.document.write(html);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 500);
}

// ─── IMPORT ────────────────────────────────────────────────

function importData(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    try {
      const data = JSON.parse(ev.target.result);
      if (data.transactions) saveTransactions(data.transactions);
      if (data.budgets)      localStorage.setItem('finflow_budgets', JSON.stringify(data.budgets));
      if (data.profile)      localStorage.setItem('finflow_profile', JSON.stringify(data.profile));
      alert('Data imported successfully!');
      renderSummary();
    } catch {
      alert('Invalid file format. Please use a FinFlow JSON export.');
    }
  };
  reader.readAsText(file);
}

// ─── DELETE ALL ────────────────────────────────────────────

function deleteAllData() {
  if (confirm('This will permanently delete ALL your data. Are you sure?')) {
    localStorage.removeItem('finflow_transactions');
    localStorage.removeItem('finflow_budgets');
    alert('All data deleted.');
    renderSummary();
  }
}

// ─── SUMMARY ───────────────────────────────────────────────

function renderSummary() {
  const txns    = getTransactions();
  const income  = txns.filter(t => t.type === 'income').reduce((s,t)  => s + t.amount, 0);
  const expense = txns.filter(t => t.type === 'expense').reduce((s,t) => s + t.amount, 0);
  const balance = income - expense;

  document.getElementById('summary-stats').innerHTML = `
    <div class="summary-stat">
      <span>Total Transactions</span>
      <span class="mono">${txns.length}</span>
    </div>
    <div class="summary-stat">
      <span>Total Income</span>
      <span class="mono income">₹${income.toLocaleString('en-IN')}</span>
    </div>
    <div class="summary-stat">
      <span>Total Expenses</span>
      <span class="mono expense">₹${expense.toLocaleString('en-IN')}</span>
    </div>
    <div class="summary-stat">
      <span>Net Balance</span>
      <span class="mono">${balance >= 0 ? '+' : ''}₹${balance.toLocaleString('en-IN')}</span>
    </div>
  `;
}

// ─── INIT ──────────────────────────────────────────────────

loadProfile();
renderSummary();