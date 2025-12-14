import { useState, type FormEvent } from "react";
import styles from "./TransactionForm.module.css";
import type { Transaction, TransactionType, Category } from "../../types";
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from "../../utils/constants";

type TransactionFormProps = {
  onAddTransaction?: (transaction: Transaction) => void;
  onCancel?: () => void;
};

const TransactionForm = ({ onAddTransaction, onCancel }: TransactionFormProps) => {
  const [type, setType] = useState<TransactionType>("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<Category>("Food");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [note, setNote] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const categories = type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleTypeChange = (newType: TransactionType) => {
    setType(newType);
    setCategory(newType === "income" ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const transaction: Transaction = {
      id: Date.now().toString(),
      amount: parseFloat(amount),
      type,
      category,
      date,
      note: note.trim() !== "" ? note.trim() : undefined,
    };

    if (onAddTransaction) {
      onAddTransaction(transaction);
    }

    // Reset form
    setAmount("");
    setNote("");
    setDate(new Date().toISOString().split("T")[0]);

    // Show success message
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const isFormValid = amount !== "" && parseFloat(amount) > 0 && date !== "";

  return (
    <div className={styles.formContainer}>
      <h1 className={styles.title}>Add Transaction</h1>
      <p className={styles.subtitle}>Record a new income or expense</p>

      {showSuccess && (
        <div className={styles.successMessage}>Transaction added successfully! 🎉</div>
      )}

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Type <span className={styles.required}>*</span>
          </label>
          <div className={styles.typeSelector}>
            <button
              type="button"
              className={`${styles.typeButton} ${styles.typeButtonIncome} ${type === "income" ? styles.active : ""}`}
              onClick={() => handleTypeChange("income")}
            >
              💰 Income
            </button>
            <button
              type="button"
              className={`${styles.typeButton} ${styles.typeButtonExpense} ${type === "expense" ? styles.active : ""}`}
              onClick={() => handleTypeChange("expense")}
            >
              💸 Expense
            </button>
          </div>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="amount" className={styles.label}>
            Amount <span className={styles.required}>*</span>
          </label>
          <input
            id="amount"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={styles.input}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="category" className={styles.label}>
            Category <span className={styles.required}>*</span>
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className={styles.select}
            required
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="date" className={styles.label}>
            Date <span className={styles.required}>*</span>
          </label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={styles.input}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="note" className={styles.label}>
            Note (Optional)
          </label>
          <textarea
            id="note"
            placeholder="Add a note about this transaction..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className={styles.textarea}
          />
        </div>

        <div className={styles.buttonGroup}>
          <button type="submit" className={styles.submitButton} disabled={!isFormValid}>
            Add Transaction
          </button>
          {onCancel && (
            <button type="button" className={styles.cancelButton} onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default TransactionForm;
