import styles from "./Transactions.module.css";
import TransactionList from "./TransactionList";
import type { Transaction } from "../../types";

type TransactionsProps = {
  transactions: Transaction[];
  currency: string;
  onDelete: (id: string) => void;
};

const Transactions = ({ transactions, currency, onDelete }: TransactionsProps) => {
  return (
    <div className={styles.transactions}>
      <div className={styles.header}>
        <h1 className={styles.title}>Transactions</h1>
        <p className={styles.subtitle}>View and manage all your financial transactions</p>
      </div>

      <TransactionList transactions={transactions} currency={currency} onDelete={onDelete} />
    </div>
  );
};

export default Transactions;
