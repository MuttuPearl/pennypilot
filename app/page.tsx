'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import { categories, calculateSummary, formatCurrency, validateExpense } from '../lib/expenses.mjs';

type Category = (typeof categories)[number];
type Expense = { id: string; description: string; amount: number; category: Category; date: string; createdAt: string };
const STORAGE_KEY = 'pennypilot.expenses.v1';
const BUDGET_KEY = 'pennypilot.budget.v1';
const today = () => new Date().toISOString().slice(0, 10);
const samples: Expense[] = [
  { id: 'sample-1', description: 'Grocery run', amount: 1240, category: 'Food', date: today(), createdAt: new Date().toISOString() },
  { id: 'sample-2', description: 'Metro card', amount: 500, category: 'Transport', date: '2026-08-23', createdAt: '2026-08-23T10:00:00.000Z' },
  { id: 'sample-3', description: 'Streaming plan', amount: 299, category: 'Entertainment', date: '2026-08-20', createdAt: '2026-08-20T10:00:00.000Z' },
  { id: 'sample-4', description: 'Electricity bill', amount: 2180, category: 'Bills', date: '2026-08-18', createdAt: '2026-08-18T10:00:00.000Z' },
];

export default function Home() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [budget, setBudget] = useState(30000);
  const [budgetDraft, setBudgetDraft] = useState('30000');
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [notice, setNotice] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({ description: '', amount: '', category: '', date: today() });

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        const storedBudget = Number(localStorage.getItem(BUDGET_KEY));
        setExpenses(stored ? JSON.parse(stored) : samples);
        if (storedBudget > 0) { setBudget(storedBudget); setBudgetDraft(String(storedBudget)); }
      } catch { setExpenses(samples); setNotice('Saved data could not be read, so sample entries were loaded.'); }
      setReady(true);
    });
  }, []);
  useEffect(() => { if (ready) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses)); } catch { queueMicrotask(() => setNotice('This browser could not save your expenses.')); } } }, [expenses, ready]);
  useEffect(() => { if (ready) { try { localStorage.setItem(BUDGET_KEY, String(budget)); } catch { queueMicrotask(() => setNotice('This browser could not save your budget.')); } } }, [budget, ready]);

  const summary = useMemo(() => calculateSummary(expenses, budget), [expenses, budget]);
  const visible = useMemo(() => expenses.filter((expense) => (filter === 'All' || expense.category === filter) && expense.description.toLowerCase().includes(query.toLowerCase())).sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt)), [expenses, filter, query]);
  const categoryTotals = useMemo(() => categories.map((category) => ({ category, amount: expenses.filter((e) => e.category === category).reduce((sum, e) => sum + e.amount, 0) })).filter((item) => item.amount > 0).sort((a, b) => b.amount - a.amount), [expenses]);

  function submitExpense(event: FormEvent) {
    event.preventDefault();
    const nextErrors = validateExpense(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) { setNotice('Please correct the highlighted fields.'); return; }
    const expense: Expense = { id: crypto.randomUUID(), description: form.description.trim(), amount: Number(form.amount), category: form.category as Category, date: form.date, createdAt: new Date().toISOString() };
    setExpenses((current) => [expense, ...current]);
    setForm({ description: '', amount: '', category: '', date: today() });
    setNotice(`Added “${expense.description}” successfully.`);
  }

  function removeExpense(expense: Expense) { setExpenses((current) => current.filter((item) => item.id !== expense.id)); setNotice(`Deleted “${expense.description}”.`); }
  function commitBudget() { const amount = Number(budgetDraft); if (amount > 0 && amount <= 100000000) { setBudget(amount); setBudgetDraft(String(amount)); setNotice('Monthly budget updated.'); } else { setBudgetDraft(String(budget)); setNotice('Enter a budget greater than zero.'); } }
  const displayDate = new Intl.DateTimeFormat('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#overview" aria-label="PennyPilot home"><span className="brand-mark">P</span><span>PennyPilot</span></a>
        <nav aria-label="Primary navigation"><a className="nav-link active" href="#overview"><span>⌁</span> Overview</a><a className="nav-link" href="#add"><span>＋</span> Add expense</a><a className="nav-link" href="#transactions"><span>↕</span> Transactions</a></nav>
        <div className="privacy-note"><span className="privacy-icon">✓</span><strong>Private by design</strong><p>Your data stays in this browser.</p></div>
      </aside>

      <section className="main-content">
        <header className="topbar"><div><p className="eyebrow">{displayDate}</p><h1>Good morning, spender.</h1></div><a className="primary-button" href="#add">＋ Add expense</a></header>
        {notice && <div className="notice" role="status"><span>{notice}</span><button type="button" onClick={() => setNotice('')} aria-label="Dismiss message">×</button></div>}
        <section id="overview" aria-labelledby="overview-title">
          <div className="section-heading"><div><p className="eyebrow">This month</p><h2 id="overview-title">Your money at a glance</h2></div><label className="budget-control">Monthly budget<input aria-label="Monthly budget" type="number" min="1" value={budgetDraft} onChange={(event) => setBudgetDraft(event.target.value)} onBlur={commitBudget} onKeyDown={(event) => { if (event.key === 'Enter') event.currentTarget.blur(); }} /></label></div>
          <div className="summary-grid">
            <article className="summary-card dark-card"><p>Total spent</p><strong>{formatCurrency(summary.total)}</strong><span>{summary.percent}% of monthly budget</span><div className="progress" aria-label={`${summary.percent}% of budget used`}><i style={{ width: `${Math.min(summary.percent, 100)}%` }} /></div></article>
            <article className={`summary-card ${summary.remaining < 0 ? 'coral-card' : 'lime-card'}`}><p>{summary.remaining < 0 ? 'Over budget' : 'Left to spend'}</p><strong>{formatCurrency(Math.abs(summary.remaining))}</strong><span>{formatCurrency(budget)} monthly budget</span></article>
            <article className="summary-card cream-card"><p>Transactions</p><strong>{expenses.length}</strong><span>{expenses.length ? 'Every entry counts' : 'Add your first expense'}</span></article>
          </div>
        </section>

        <div className="dashboard-grid">
          <section className="panel" aria-labelledby="breakdown-title"><div className="panel-heading"><div><p className="eyebrow">Pattern</p><h2 id="breakdown-title">Where it went</h2></div></div>{categoryTotals.length ? <div className="breakdown-list">{categoryTotals.slice(0, 5).map((item, index) => <div className="breakdown-row" key={item.category}><div><span className={`dot dot-${index}`} /><strong>{item.category}</strong><b>{formatCurrency(item.amount)}</b></div><div className="bar"><i className={`bar-${index}`} style={{ width: `${(item.amount / categoryTotals[0].amount) * 100}%` }} /></div></div>)}</div> : <EmptyState text="Your category breakdown will appear here." />}</section>
          <form className="panel quick-add" id="add" aria-labelledby="add-title" onSubmit={submitExpense} noValidate><p className="eyebrow">Quick entry</p><h2 id="add-title">Add an expense</h2><label>Description<input value={form.description} maxLength={60} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="e.g. Lunch with friends" aria-invalid={!!errors.description} aria-describedby={errors.description ? 'description-error' : undefined} />{errors.description && <em id="description-error">{errors.description}</em>}</label><div className="field-row"><label>Amount<input value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} inputMode="decimal" placeholder="₹ 0.00" aria-invalid={!!errors.amount} aria-describedby={errors.amount ? 'amount-error' : undefined} />{errors.amount && <em id="amount-error">{errors.amount}</em>}</label><label>Category<select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} aria-invalid={!!errors.category} aria-describedby={errors.category ? 'category-error' : undefined}><option value="" disabled>Select</option>{categories.map((category) => <option key={category}>{category}</option>)}</select>{errors.category && <em id="category-error">{errors.category}</em>}</label></div><label>Date<input type="date" max={today()} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} aria-invalid={!!errors.date} aria-describedby={errors.date ? 'date-error' : undefined} />{errors.date && <em id="date-error">{errors.date}</em>}</label><button className="primary-button full" type="submit">Save expense</button></form>
        </div>

        <section className="panel transactions-panel" id="transactions" aria-labelledby="recent-title">
          <div className="panel-heading transactions-heading"><div><p className="eyebrow">Activity</p><h2 id="recent-title">Transactions</h2></div><div className="filters"><label><span className="sr-only">Search expenses</span><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search expenses…" /></label><label><span className="sr-only">Filter category</span><select value={filter} onChange={(e) => setFilter(e.target.value)}><option>All</option>{categories.map((category) => <option key={category}>{category}</option>)}</select></label></div></div>
          {visible.length ? <div className="expense-list">{visible.map((expense, index) => <article className="expense-row" key={expense.id}><span className={`expense-icon icon-${index % 4}`}>{expense.category.charAt(0)}</span><div><strong>{expense.description}</strong><p>{expense.category} · {new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${expense.date}T00:00:00`))}</p></div><b>{formatCurrency(expense.amount)}</b><button className="delete-button" type="button" onClick={() => removeExpense(expense)} aria-label={`Delete ${expense.description}`}>×</button></article>)}</div> : <EmptyState text={expenses.length ? 'No expenses match your search.' : 'No expenses yet. Add one above to get started.'} />}
        </section>
        <footer><span>PennyPilot</span><p>Clear spending, calmer decisions. Data is saved only on this device.</p></footer>
      </section>
    </main>
  );
}

function EmptyState({ text }: { text: string }) { return <div className="empty-state"><span>◎</span><p>{text}</p></div>; }
