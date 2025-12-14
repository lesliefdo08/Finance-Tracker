import type { Transaction } from "../types";

const STORAGE_KEY = "finance-tracker-transactions";

export const saveTransactions = (transactions: Transaction[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch (error) {
    console.error("Failed to save transactions:", error);
  }
};

export const loadTransactions = (): Transaction[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as Transaction[]) : [];
  } catch (error) {
    console.error("Failed to load transactions:", error);
    return [];
  }
};
