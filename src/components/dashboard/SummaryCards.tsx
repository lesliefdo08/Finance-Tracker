import styles from "./SummaryCards.module.css";
import type { TransactionSummary } from "../../types";
import { formatCurrency } from "../../utils/calculations";

type SummaryCardsProps = {
  summary: TransactionSummary;
  currency: string;
  transactionCount: number;
};

const SummaryCards = ({ summary, currency, transactionCount }: SummaryCardsProps) => {
  return (
    <div className={styles.summaryCards}>
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div className={styles.cardTitle}>
            <span className={styles.icon}>💰</span>
            Total Balance
          </div>
        </div>
        <h2 className={`${styles.cardAmount} ${styles.balanceAmount}`}>
          {formatCurrency(summary.totalBalance, currency)}
        </h2>
        <div className={styles.cardFooter}>
          Based on {transactionCount} transaction
          {transactionCount !== 1 ? "s" : ""}
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div className={styles.cardTitle}>
            <span className={styles.icon}>📈</span>
            Total Income
          </div>
        </div>
        <h2 className={`${styles.cardAmount} ${styles.incomeAmount}`}>
          {formatCurrency(summary.totalIncome, currency)}
        </h2>
        <div className={styles.cardFooter}>Money received</div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div className={styles.cardTitle}>
            <span className={styles.icon}>📉</span>
            Total Expenses
          </div>
        </div>
        <h2 className={`${styles.cardAmount} ${styles.expenseAmount}`}>
          {formatCurrency(summary.totalExpenses, currency)}
        </h2>
        <div className={styles.cardFooter}>Money spent</div>
      </div>
    </div>
  );
};

export default SummaryCards;
