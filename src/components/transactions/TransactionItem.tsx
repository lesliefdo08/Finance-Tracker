import styles from "./TransactionItem.module.css";
import type { Transaction } from "../../types";
import { formatCurrency, formatDate } from "../../utils/calculations";

type TransactionItemProps = {
  transaction: Transaction;
  currency: string;
  onDelete?: (id: string) => void;
};

const TransactionItem = ({ transaction, currency, onDelete }: TransactionItemProps) => {
  const isIncome = transaction.type === "income";

  const getCategoryEmoji = (category: string): string => {
    const emojiMap: Record<string, string> = {
      Salary: "💼",
      Freelance: "💻",
      Investment: "📈",
      "Other Income": "💵",
      Food: "🍔",
      Travel: "✈️",
      Rent: "🏠",
      Utilities: "💡",
      Entertainment: "🎮",
      Shopping: "🛍️",
      Healthcare: "⚕️",
      Education: "📚",
      "Other Expense": "📦",
    };
    return emojiMap[category] || "💰";
  };

  return (
    <div className={styles.transactionItem}>
      <div
        className={`${styles.iconContainer} ${isIncome ? styles.incomeIcon : styles.expenseIcon}`}
      >
        {getCategoryEmoji(transaction.category)}
      </div>

      <div className={styles.details}>
        <div className={styles.topRow}>
          <span className={styles.category}>{transaction.category}</span>
          <span
            className={`${styles.amount} ${isIncome ? styles.incomeAmount : styles.expenseAmount}`}
          >
            {isIncome ? "+" : "-"}
            {formatCurrency(transaction.amount, currency)}
          </span>
        </div>

        <div className={styles.bottomRow}>
          <span className={styles.date}>{formatDate(transaction.date)}</span>
          {transaction.note?.trim() !== "" && (
            <span className={styles.note}>📝 {transaction.note}</span>
          )}
        </div>
      </div>

      {onDelete && (
        <button
          className={styles.deleteButton}
          onClick={() => onDelete(transaction.id)}
          title="Delete transaction"
        >
          Delete
        </button>
      )}
    </div>
  );
};

export default TransactionItem;
