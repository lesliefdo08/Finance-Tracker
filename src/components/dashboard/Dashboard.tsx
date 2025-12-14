import styles from "./Dashboard.module.css";
import SummaryCards from "./SummaryCards";
import type { Transaction } from "../../types";
import { calculateSummary } from "../../utils/calculations";

const currencies = ["USD", "EUR", "GBP", "INR", "JPY", "AUD", "CAD"];

type DashboardProps = {
  transactions: Transaction[];
  currency: string;
  onCurrencyChange: (currency: string) => void;
};

const Dashboard = ({ transactions, currency, onCurrencyChange }: DashboardProps) => {
  const summary = calculateSummary(transactions);
  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h1 className={styles.title}>Dashboard</h1>
        <div className={styles.headerRow}>
          <p className={styles.subtitle}>Overview of your financial data</p>
          <select
            name="Currency Selector"
            id="currencySelector"
            value={currency}
            onChange={(e) => onCurrencyChange(e.target.value)}
            className={styles.currencySelector}
          >
            {currencies.map((eachCurrency) => (
              <option key={eachCurrency} value={eachCurrency}>
                {eachCurrency}
              </option>
            ))}
          </select>
        </div>
      </div>

      <SummaryCards summary={summary} currency={currency} transactionCount={transactions.length} />

      {recentTransactions.length > 0 && (
        <div className={styles.recentSection}>
          <h2 className={styles.sectionTitle}>Recent Transactions</h2>
          <div className={styles.recentList}>
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className={styles.recentItem}>
                <div className={styles.recentDetails}>
                  <span className={styles.recentCategory}>{transaction.category}</span>
                  <span className={styles.recentDate}>
                    {new Date(transaction.date).toLocaleDateString()}
                  </span>
                </div>
                <span
                  className={`${styles.recentAmount} ${transaction.type === "income" ? styles.recentIncome : styles.recentExpense}`}
                >
                  {transaction.type === "income" ? "+" : "-"}
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency,
                  }).format(transaction.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
