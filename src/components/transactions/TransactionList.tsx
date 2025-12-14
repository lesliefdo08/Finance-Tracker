import { useState } from "react";
import styles from "./TransactionList.module.css";
import TransactionItem from "./TransactionItem";
import type { Transaction } from "../../types";

type TransactionListProps = {
  transactions: Transaction[];
  currency: string;
  onDelete?: (id: string) => void;
};

const TransactionList = ({ transactions, currency, onDelete }: TransactionListProps) => {
  const [filter, setFilter] = useState<"all" | "income" | "expense">("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTransactions = transactions
    .filter((t) => {
      if (filter !== "all" && t.type !== filter) return false;
      if (searchTerm !== "") {
        const matchesCategory = t.category.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesNote = t.note?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false;
        if (!matchesCategory && !matchesNote) {
          return false;
        }
      }
      return true;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className={styles.transactionList}>
      <div className={styles.header}>
        <div className={styles.topRow}>
          <h2 className={styles.title}>All Transactions ({filteredTransactions.length})</h2>
          <div className={styles.filterGroup}>
            <label htmlFor="filter" className={styles.filterLabel}>
              Filter:
            </label>
            <select
              id="filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value as "all" | "income" | "expense")}
              className={styles.filterSelect}
            >
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expenses</option>
            </select>
          </div>
        </div>
        <input
          type="text"
          placeholder="🔍 Search by category or note..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      {filteredTransactions.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📭</div>
          <h3 className={styles.emptyTitle}>No transactions found</h3>
          <p className={styles.emptyText}>
            {searchTerm !== "" || filter !== "all"
              ? "Try adjusting your filters"
              : "Start by adding your first transaction"}
          </p>
        </div>
      ) : (
        <ul className={styles.list}>
          {filteredTransactions.map((transaction) => (
            <li key={transaction.id}>
              <TransactionItem transaction={transaction} currency={currency} onDelete={onDelete} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TransactionList;
