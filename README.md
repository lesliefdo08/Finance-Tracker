# 💰 Personal Finance Tracker

> **Built with GitHub Copilot for MLH Global Hack Week** 🚀

A modern, feature-rich personal finance tracking application that helps you manage your income and expenses with an intuitive interface, smart categorization, and real-time financial insights.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19.2-blue)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7.2-purple)](https://vitejs.dev/)
[![Built with GitHub Copilot](https://img.shields.io/badge/Built%20with-GitHub%20Copilot-green)](https://github.com/features/copilot)

---

## 🎯 About This Project

This Personal Finance Tracker was developed as part of the **MLH Global Hack Week** challenge:

**"Use GitHub Copilot to complete any of this week's challenges."**

### 🤖 Built with GitHub Copilot

**This entire project was built using GitHub Copilot as the primary development assistant.** From initial component scaffolding to implementing complex state management logic, GitHub Copilot accelerated development by:

- ✅ **Generating TypeScript interfaces and types** with proper type safety
- ✅ **Creating React components** with modern hooks and best practices
- ✅ **Writing CSS modules** with responsive design patterns
- ✅ **Implementing localStorage persistence** logic
- ✅ **Building utility functions** for calculations and formatting
- ✅ **Configuring ESLint and Prettier** rules
- ✅ **Fixing type errors** and suggesting optimal solutions

GitHub Copilot transformed this from a concept to a fully functional, production-ready application in a fraction of the time traditional development would take.

---

## ✨ Features

### 💳 **Complete Transaction Management**
- Add and track both **income** and **expenses**
- **13+ categories** including:
  - 💼 Income: Salary, Freelance, Investment, Other Income
  - 💸 Expenses: Food, Travel, Rent, Utilities, Entertainment, Shopping, Healthcare, Education, Other
- Date tracking for every transaction
- Optional notes for additional context
- One-click delete functionality

### 📊 **Real-Time Financial Dashboard**
- **Live balance calculation** (Income - Expenses)
- **Total income tracking** with visual indicators
- **Total expense monitoring** with color-coded displays
- **Recent transactions widget** showing your latest 5 entries
- **Multi-currency support**: USD, EUR, GBP, INR, JPY, AUD, CAD

### 🔍 **Smart Transaction Search & Filter**
- **Real-time search** by category or note content
- **Filter by type**: View all transactions, income only, or expenses only
- **Automatic sorting** by date (newest first)
- **Empty state handling** with helpful messages

### 🎨 **Modern, Polished UI/UX**
- **Clean, professional design** suitable for daily use
- **Fully responsive** - optimized for mobile, tablet, and desktop
- **Visual clarity** - Green for income ✅, Red for expenses ❌
- **Category emojis** for instant recognition
- **Smooth animations** and transitions
- **Accessible navigation** with clear CTAs

### 💾 **Persistent Data Storage**
- **Automatic localStorage sync** - no data loss on refresh
- **Instant data restoration** on page load
- **Client-side only** - no backend required, works offline

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Frontend Framework** | [React 19.2.3](https://react.dev/) |
| **Language** | [TypeScript 5.9.3](https://www.typescriptlang.org/) |
| **Build Tool** | [Vite 7.2 (Rolldown)](https://vitejs.dev/) |
| **Styling** | CSS Modules with CSS Custom Properties |
| **State Management** | React Hooks (`useState`, `useEffect`) |
| **Data Persistence** | Browser LocalStorage API |
| **Code Quality** | ESLint 9.39 + Prettier 3.7 |
| **Type Checking** | TypeScript Strict Mode |
| **Development Tool** | **GitHub Copilot** 🤖 |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.x or higher
- **npm** 9.x or higher

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/lesliefdo08/Finance-Tracker.git
   cd Finance-Tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   Navigate to http://localhost:5173
   ```

### Build for Production

```bash
npm run build
npm run preview
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create optimized production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Check code quality with ESLint |
| `npm run lint:fix` | Auto-fix ESLint issues |
| `npm run format` | Format code with Prettier |

---

## 📖 How to Use

### Adding a New Transaction

1. Click **"+ Add Transaction"** in the top navigation
2. Choose transaction type: **Income** 💰 or **Expense** 💸
3. Enter the amount (e.g., 1500.00)
4. Select a category from the dropdown
5. Pick the transaction date
6. (Optional) Add a note for context
7. Click **"Add Transaction"**

### Viewing Your Financial Overview

- Navigate to **Dashboard** to see:
  - **Total Balance** - Your current financial position
  - **Total Income** - All money received
  - **Total Expenses** - All money spent
  - **Recent Transactions** - Last 5 entries

### Managing Transactions

1. Go to the **Transactions** page
2. Use the **search bar** to find specific transactions
3. Filter by **All** / **Income** / **Expenses**
4. Click **Delete** to remove any transaction

### Changing Display Currency

- Use the **currency selector** in the Dashboard header
- All financial values will automatically reformat

---

## 🏗️ Project Architecture

```
src/
├── components/
│   ├── dashboard/
│   │   ├── Dashboard.tsx              # Main dashboard view
│   │   ├── Dashboard.module.css       # Dashboard styles
│   │   ├── SummaryCards.tsx           # Balance/Income/Expense cards
│   │   └── SummaryCards.module.css    # Card styles
│   └── transactions/
│       ├── TransactionForm.tsx        # Add transaction form
│       ├── TransactionForm.module.css # Form styles
│       ├── TransactionItem.tsx        # Individual transaction display
│       ├── TransactionItem.module.css # Item styles
│       ├── TransactionList.tsx        # Transaction list with filter
│       ├── TransactionList.module.css # List styles
│       ├── Transactions.tsx           # Transactions page view
│       └── Transactions.module.css    # Page styles
├── types/
│   └── index.ts                       # TypeScript type definitions
├── utils/
│   ├── calculations.ts                # Financial calculations & formatting
│   ├── constants.ts                   # Category constants
│   └── storage.ts                     # LocalStorage helpers
├── App.tsx                            # Root component with state
├── App.module.css                     # App-level styles
├── index.css                          # Global styles & CSS variables
└── main.tsx                           # App entry point
```

---

## 🎓 MLH Global Hack Week Submission

### Challenge: Use GitHub Copilot

This project was created for **MLH Global Hack Week** as a demonstration of how GitHub Copilot can accelerate full-stack development. The challenge required using GitHub Copilot to build a functional application.

### Achievement Highlights ✅

- ✅ **Functional MVP** with complete CRUD operations
- ✅ **Modern tech stack** (React 19 + TypeScript 5.9 + Vite 7)
- ✅ **Production-ready code** with ESLint + Prettier
- ✅ **Fully responsive design** for all devices
- ✅ **Data persistence** with localStorage
- ✅ **Comprehensive documentation**
- ✅ **Zero build errors** - production build passes
- ✅ **Clean Git history** with meaningful commits

### GitHub Copilot's Impact

**Development Time**: ~2-3 hours with Copilot vs. estimated 8-10 hours without

**Lines of Code Generated**: ~1,500+ lines across 20+ files

**Key Contributions**:
- Rapid component scaffolding
- Type-safe interfaces and utilities
- Responsive CSS with modern patterns
- Bug fixes and optimization suggestions

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Leslie Fernando**

- GitHub: [@lesliefdo08](https://github.com/lesliefdo08)
- Repository: [Finance-Tracker](https://github.com/lesliefdo08/Finance-Tracker)

---

## 🙏 Acknowledgments

- **MLH Global Hack Week** for hosting the challenge
- **GitHub Copilot** for accelerating development
- **React & TypeScript communities** for excellent documentation
- **Vite team** for the blazing-fast build tool

---

<div align="center">

**⭐ Star this repo if you found it helpful!**

**Made with ❤️ and GitHub Copilot for MLH Global Hack Week**

</div>
