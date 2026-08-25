export const categories: readonly [
  'Food',
  'Transport',
  'Shopping',
  'Bills',
  'Health',
  'Entertainment',
  'Other',
];

export type ExpenseInput = {
  description?: string;
  amount?: string | number;
  category?: string;
  date?: string;
};

export type ExpenseAmount = { amount?: string | number };

export function validateExpense(expense: ExpenseInput): Record<string, string>;
export function calculateSummary(
  expenses: ExpenseAmount[],
  budget: number,
): { total: number; remaining: number; percent: number };
export function formatCurrency(value: string | number): string;

