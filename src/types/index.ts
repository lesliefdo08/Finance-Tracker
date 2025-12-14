export type TransactionType = "income" | "expense";

export type Category =
  | "Salary"
  | "Freelance"
  | "Investment"
  | "Other Income"
  | "Food"
  | "Travel"
  | "Rent"
  | "Utilities"
  | "Entertainment"
  | "Shopping"
  | "Healthcare"
  | "Education"
  | "Other Expense";

export type Transaction = {
  id: string;
  amount: number;
  type: TransactionType;
  category: Category;
  date: string;
  note?: string;
};

export type TransactionSummary = {
  totalBalance: number;
  totalIncome: number;
  totalExpenses: number;
};
