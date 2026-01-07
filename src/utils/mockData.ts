import { type Transaction } from '../types/type';

const STORAGE_KEY = 'expense_tracker_mock_data';

// Income categories
export const INCOME_CATEGORIES = [
  'Salary',
  'Freelance',
  'Dividend',
  'Gift',
  'Other'
];

// Expense categories
export const EXPENSE_CATEGORIES = [
  'Food',
  'Transport',
  'Shopping',
  'Bills',
  'Entertainment',
  'Health',
  'Other'
];

// Investment categories
export const INVESTMENT_CATEGORIES = [
  'Gold ETF',
  'Stocks',
  'MF',
  'Silver',
  'Other'
];

// Generate sample mock data
const generateMockData = (): Transaction[] => {
  const now = new Date();
  const transactions: Transaction[] = [];

  // Generate income transactions
  for (let i = 0; i < 8; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() - i * 2);
    
    transactions.push({
      id: `income_${i + 1}`,
      type: 'income',
      category: INCOME_CATEGORIES[Math.floor(Math.random() * INCOME_CATEGORIES.length)],
      amount: Math.floor(Math.random() * 50000) + 10000, // 10k - 60k
      description: `Income transaction ${i + 1}`,
      date: date.toISOString().split('T')[0],
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
    });
  }

  // Generate expense transactions
  for (let i = 0; i < 15; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    transactions.push({
      id: `expense_${i + 1}`,
      type: 'expense',
      category: EXPENSE_CATEGORIES[Math.floor(Math.random() * EXPENSE_CATEGORIES.length)],
      amount: Math.floor(Math.random() * 5000) + 100, // 100 - 5100
      description: `Expense transaction ${i + 1}`,
      date: date.toISOString().split('T')[0],
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
    });
  }

  // Generate investment transactions with realistic data
  const investmentDescriptions: Record<string, string[]> = {
    'Gold ETF': [
      'Gold ETF Purchase - SBI Gold ETF',
      'Gold ETF Investment - HDFC Gold ETF',
      'Gold ETF Units - Axis Gold ETF',
      'Gold ETF SIP - ICICI Prudential Gold ETF',
    ],
    'Stocks': [
      'Reliance Industries Stock Purchase',
      'TCS Shares Investment',
      'Infosys Stock Purchase',
      'HDFC Bank Shares',
      'ITC Limited Stock Investment',
      'Bharti Airtel Shares',
    ],
    'MF': [
      'Mutual Fund SIP - Large Cap Fund',
      'Mutual Fund Investment - Mid Cap Fund',
      'MF SIP - Small Cap Fund',
      'Mutual Fund - Balanced Fund',
      'MF Investment - Equity Fund',
      'Mutual Fund SIP - Debt Fund',
    ],
    'Silver': [
      'Silver Investment - Physical Silver',
      'Silver ETF Purchase',
      'Silver Coins Investment',
      'Silver Bars Purchase',
    ],
    'Other': [
      'Cryptocurrency Investment',
      'Real Estate Investment',
      'Bonds Purchase',
      'FD Investment',
    ],
  };

  // Generate 12 investment transactions with varied dates and realistic descriptions
  for (let i = 0; i < 12; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() - i * 5 - Math.floor(Math.random() * 10)); // Spread over last 2-3 months
    
    const category = INVESTMENT_CATEGORIES[Math.floor(Math.random() * INVESTMENT_CATEGORIES.length)];
    const descriptions = investmentDescriptions[category] || ['Investment'];
    const description = descriptions[Math.floor(Math.random() * descriptions.length)];
    
    // Realistic amounts based on category
    let amount: number;
    switch (category) {
      case 'Gold ETF':
        amount = Math.floor(Math.random() * 50000) + 10000; // 10k - 60k
        break;
      case 'Stocks':
        amount = Math.floor(Math.random() * 200000) + 5000; // 5k - 205k
        break;
      case 'MF':
        amount = Math.floor(Math.random() * 100000) + 5000; // 5k - 105k
        break;
      case 'Silver':
        amount = Math.floor(Math.random() * 30000) + 5000; // 5k - 35k
        break;
      default:
        amount = Math.floor(Math.random() * 150000) + 10000; // 10k - 160k
    }
    
    transactions.push({
      id: `investment_${i + 1}`,
      type: 'investment',
      category: category,
      amount: amount,
      description: description,
      date: date.toISOString().split('T')[0],
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
    });
  }

  // Generate November 2025 data for history
  const november2025 = new Date(2025, 10, 1); // November 2025 (month is 0-indexed, so 10 = November)
  
  // November Income transactions
  for (let i = 0; i < 10; i++) {
    const date = new Date(november2025);
    date.setDate(date.getDate() + Math.floor(Math.random() * 30)); // Random day in November
    
    transactions.push({
      id: `nov_income_${i + 1}`,
      type: 'income',
      category: INCOME_CATEGORIES[Math.floor(Math.random() * INCOME_CATEGORIES.length)],
      amount: Math.floor(Math.random() * 50000) + 10000, // 10k - 60k
      description: `November Income ${i + 1}`,
      date: date.toISOString().split('T')[0],
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
    });
  }

  // November Expense transactions
  for (let i = 0; i < 20; i++) {
    const date = new Date(november2025);
    date.setDate(date.getDate() + Math.floor(Math.random() * 30)); // Random day in November
    
    transactions.push({
      id: `nov_expense_${i + 1}`,
      type: 'expense',
      category: EXPENSE_CATEGORIES[Math.floor(Math.random() * EXPENSE_CATEGORIES.length)],
      amount: Math.floor(Math.random() * 5000) + 100, // 100 - 5100
      description: `November Expense ${i + 1}`,
      date: date.toISOString().split('T')[0],
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
    });
  }

  // November Investment transactions
  for (let i = 0; i < 8; i++) {
    const date = new Date(november2025);
    date.setDate(date.getDate() + Math.floor(Math.random() * 30)); // Random day in November
    
    const category = INVESTMENT_CATEGORIES[Math.floor(Math.random() * INVESTMENT_CATEGORIES.length)];
    const descriptions = investmentDescriptions[category] || ['Investment'];
    const description = descriptions[Math.floor(Math.random() * descriptions.length)];
    
    // Realistic amounts based on category
    let amount: number;
    switch (category) {
      case 'Gold ETF':
        amount = Math.floor(Math.random() * 50000) + 10000; // 10k - 60k
        break;
      case 'Stocks':
        amount = Math.floor(Math.random() * 200000) + 5000; // 5k - 205k
        break;
      case 'MF':
        amount = Math.floor(Math.random() * 100000) + 5000; // 5k - 105k
        break;
      case 'Silver':
        amount = Math.floor(Math.random() * 30000) + 5000; // 5k - 35k
        break;
      default:
        amount = Math.floor(Math.random() * 150000) + 10000; // 10k - 160k
    }
    
    transactions.push({
      id: `nov_investment_${i + 1}`,
      type: 'investment',
      category: category,
      amount: amount,
      description: description,
      date: date.toISOString().split('T')[0],
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
    });
  }

  return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

// Load transactions from localStorage or generate new
export const loadTransactions = (): Transaction[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading transactions from localStorage:', error);
  }
  
  // Generate and save initial mock data
  const mockData = generateMockData();
  saveTransactions(mockData);
  return mockData;
};

// Save transactions to localStorage
export const saveTransactions = (transactions: Transaction[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch (error) {
    console.error('Error saving transactions to localStorage:', error);
  }
};

// Add a new transaction
export const addTransaction = (transaction: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>): Transaction => {
  const transactions = loadTransactions();
  const newTransaction: Transaction = {
    ...transaction,
    id: `${transaction.type}_${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  transactions.unshift(newTransaction);
  saveTransactions(transactions);
  return newTransaction;
};

// Update a transaction
export const updateTransaction = (id: string, updates: Partial<Transaction>): Transaction | null => {
  const transactions = loadTransactions();
  const index = transactions.findIndex(t => t.id === id);
  
  if (index === -1) return null;
  
  transactions[index] = {
    ...transactions[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  
  saveTransactions(transactions);
  return transactions[index];
};

// Delete a transaction
export const deleteTransaction = (id: string): boolean => {
  const transactions = loadTransactions();
  const filtered = transactions.filter(t => t.id !== id);
  
  if (filtered.length === transactions.length) return false;
  
  saveTransactions(filtered);
  return true;
};

// Get transactions by type
export const getTransactionsByType = (type: 'income' | 'expense' | 'investment'): Transaction[] => {
  return loadTransactions().filter(t => t.type === type);
};

// Get transactions by date range
export const getTransactionsByDateRange = (startDate: string, endDate: string): Transaction[] => {
  return loadTransactions().filter(t => {
    const transactionDate = new Date(t.date);
    const start = new Date(startDate);
    const end = new Date(endDate);
    return transactionDate >= start && transactionDate <= end;
  });
};

// Get current month transactions
export const getCurrentMonthTransactions = (): Transaction[] => {
  const transactions = loadTransactions();
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  
  return transactions.filter(t => {
    const date = new Date(t.date);
    return date >= startOfMonth && date <= endOfMonth;
  });
};

// Get monthly history data
export interface MonthlyHistory {
  month: string; // Format: "YYYY-MM"
  monthName: string; // Format: "January 2024"
  income: number;
  expense: number;
  investment: number;
  saving: number; // income - expense - investment
}

export const getMonthlyHistory = (): MonthlyHistory[] => {
  const transactions = loadTransactions();
  const monthlyData: Record<string, MonthlyHistory> = {};
  
  transactions.forEach(t => {
    const date = new Date(t.date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const monthName = date.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
    
    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = {
        month: monthKey,
        monthName: monthName,
        income: 0,
        expense: 0,
        investment: 0,
        saving: 0,
      };
    }
    
    if (t.type === 'income') {
      monthlyData[monthKey].income += t.amount;
    } else if (t.type === 'expense') {
      monthlyData[monthKey].expense += t.amount;
    } else if (t.type === 'investment') {
      monthlyData[monthKey].investment += t.amount;
    }
  });
  
  // Calculate saving for each month and filter out current month
  const now = new Date();
  const currentMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  
  return Object.values(monthlyData)
    .filter(month => month.month !== currentMonthKey)
    .map(month => ({
      ...month,
      saving: month.income - month.expense - month.investment,
    }))
    .sort((a, b) => b.month.localeCompare(a.month)); // Sort by month descending (newest first)
};

// Get dashboard summary
export const getDashboardSummary = () => {
  const transactions = loadTransactions();
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  
  const monthTransactions = transactions.filter(t => {
    const date = new Date(t.date);
    return date >= startOfMonth && date <= endOfMonth;
  });
  
  const totalIncome = monthTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalExpense = monthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalInvestment = monthTransactions
    .filter(t => t.type === 'investment')
    .reduce((sum, t) => sum + t.amount, 0);
  
  return {
    totalIncome,
    totalExpense,
    totalInvestment,
    balance: totalIncome - totalExpense - totalInvestment,
  };
};

