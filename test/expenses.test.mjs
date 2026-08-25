import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateSummary, formatCurrency, validateExpense } from '../lib/expenses.mjs';

test('calculates totals, remaining budget, and percentage', () => {
  assert.deepEqual(calculateSummary([{ amount: 125.5 }, { amount: 74.5 }], 1000), { total: 200, remaining: 800, percent: 20 });
});

test('validates required expense fields', () => {
  const errors = validateExpense({ description: ' ', amount: '0', category: '', date: '' });
  assert.deepEqual(Object.keys(errors).sort(), ['amount', 'category', 'date', 'description']);
});

test('accepts a complete valid expense', () => {
  assert.deepEqual(validateExpense({ description: 'Lunch', amount: '250.50', category: 'Food', date: '2026-08-20' }), {});
});

test('formats values as Indian rupees', () => {
  assert.match(formatCurrency(1240), /1,240/);
});
