import { useState, useEffect } from "react";
import styles from "./App.module.css";
import Dashboard from "./components/dashboard/Dashboard";
import Transactions from "./components/transactions/Transactions";
import TransactionForm from "./components/transactions/TransactionForm";
import type { Transaction } from "./types";
import { loadTransactions, saveTransactions } from "./utils/storage";

type View = "dashboard" | "transactions" | "add";

function App() {
  const [currentView, setCurrentView] = useState<View>("dashboard");
  const [transactions, setTransactions] = useState<Transaction[]>(loadTransactions);
  const [selectedCurrency, setSelectedCurrency] = useState<string>("USD");

  // Save transactions to localStorage whenever they change
  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  const handleAddTransaction = (transaction: Transaction) => {
    setTransactions((prev) => [transaction, ...prev]);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <main className={styles.app}>
      <nav className={styles.nav}>
        <div className={styles.navBrand}>
          <span className={styles.navLogo}>💰</span>
          <h1 className={styles.navTitle}>Finance Tracker</h1>
        </div>
        <div className={styles.navLinks}>
          <button
            className={`${styles.navLink} ${currentView === "dashboard" ? styles.navLinkActive : ""}`}
            onClick={() => setCurrentView("dashboard")}
          >
            Dashboard
          </button>
          <button
            className={`${styles.navLink} ${currentView === "transactions" ? styles.navLinkActive : ""}`}
            onClick={() => setCurrentView("transactions")}
          >
            Transactions
          </button>
          <button
            className={`${styles.navLink} ${currentView === "add" ? styles.navLinkActive : ""}`}
            onClick={() => {
              setCurrentView("add");
            }}
          >
            + Add Transaction
          </button>
        </div>
      </nav>

      <section className={styles.main}>
        {currentView === "dashboard" && (
          <Dashboard
            transactions={transactions}
            currency={selectedCurrency}
            onCurrencyChange={setSelectedCurrency}
          />
        )}
        {currentView === "transactions" && (
          <Transactions
            transactions={transactions}
            currency={selectedCurrency}
            onDelete={handleDeleteTransaction}
          />
        )}
        {currentView === "add" && (
          <TransactionForm
            onAddTransaction={handleAddTransaction}
            onCancel={() => setCurrentView("dashboard")}
          />
        )}
      </section>
    </main>
  );
}

export default App;
