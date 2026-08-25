export const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Health', 'Entertainment', 'Other'];

export function validateExpense(expense) {
  const errors = {};
  const description = String(expense.description || '').trim();
  const amount = Number(expense.amount);
  if (!description) errors.description = 'Enter a description.';
  else if (description.length > 60) errors.description = 'Keep the description under 60 characters.';
  if (!expense.amount || !Number.isFinite(amount) || amount <= 0) errors.amount = 'Enter an amount greater than zero.';
  else if (amount > 100000000) errors.amount = 'Enter an amount below ₹10 crore.';
  if (!categories.includes(expense.category)) errors.category = 'Choose a category.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(expense.date || '')) errors.date = 'Choose a valid date.';
  else if (expense.date > new Date().toISOString().slice(0, 10)) errors.date = 'The date cannot be in the future.';
  return errors;
}

export function calculateSummary(expenses, budget) {
  const total = Math.round(expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0) * 100) / 100;
  const safeBudget = Number(budget) > 0 ? Number(budget) : 0;
  return { total, remaining: Math.round((safeBudget - total) * 100) / 100, percent: safeBudget ? Math.round((total / safeBudget) * 100) : 0 };
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(Number(value) || 0);
}
