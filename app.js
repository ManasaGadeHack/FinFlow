// FinFlow - Shared Utility Functions

function getTransactions() {
  return JSON.parse(localStorage.getItem('finflow_transactions') || '[]');
}

function saveTransactions(txns) {
  localStorage.setItem('finflow_transactions', JSON.stringify(txns));
}

function getCategoryEmoji(cat) {
  const map = {
    Food: '🍔', Transport: '🚗', Shopping: '🛍️',
    Bills: '💡', Health: '🏥', Entertainment: '🎬',
    Salary: '💼', Other: '📦'
  };
  return map[cat] || '📦';
}

function getRecommendation(txns, income, expense) {
  if (txns.length === 0) return 'Add transactions to get personalized recommendations.';

  const cats = {};
  txns.filter(t => t.type === 'expense').forEach(t => {
    cats[t.category] = (cats[t.category] || 0) + t.amount;
  });

  const topCat = Object.entries(cats).sort((a,b) => b[1]-a[1])[0];
  const savingsRate = income > 0 ? Math.round(((income - expense) / income) * 100) : 0;

  if (savingsRate < 0) return `⚠ You're spending ₹${(expense - income).toLocaleString('en-IN')} more than you earn! Cut back on ${topCat ? topCat[0] : 'expenses'}.`;
  if (savingsRate < 10) return `Your savings rate is low (${savingsRate}%). Try reducing ${topCat ? topCat[0] : 'spending'} to save at least 20%.`;
  if (savingsRate < 20) return `Good progress! You're saving ${savingsRate}% of income. Target 20%+ for financial health.`;
  if (topCat && income > 0 && topCat[1] / income > 0.4) return `⚠ ${topCat[0]} takes up ${Math.round((topCat[1]/income)*100)}% of your income. Consider setting a budget limit.`;
  return `🎉 Great job! You're saving ${savingsRate}% of your income. Keep it up!`;
}