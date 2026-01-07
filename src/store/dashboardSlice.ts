import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Transaction, DashboardSummary } from '../types/type';
import {
  loadTransactions,
  addTransaction as addTransactionUtil,
  updateTransaction as updateTransactionUtil,
  deleteTransaction as deleteTransactionUtil,
  getDashboardSummary,
  getCurrentMonthTransactions,
} from '../utils/mockData';

interface DashboardState {
  transactions: Transaction[];
  incomes: Transaction[];
  expenses: Transaction[];
  investments: Transaction[];
  summary: DashboardSummary;
  loading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  transactions: [],
  incomes: [],
  expenses: [],
  investments: [],
  summary: {
    totalIncome: 0,
    totalExpense: 0,
    totalInvestment: 0,
    balance: 0,
  },
  loading: false,
  error: null,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    fetchTransactions: (state) => {
      state.loading = true;
      state.error = null;
      try {
        // Only get current month transactions
        const currentMonthTransactions = getCurrentMonthTransactions();
        state.transactions = currentMonthTransactions;
        state.incomes = currentMonthTransactions.filter(t => t.type === 'income');
        state.expenses = currentMonthTransactions.filter(t => t.type === 'expense');
        state.investments = currentMonthTransactions.filter(t => t.type === 'investment');
        state.summary = getDashboardSummary();
        state.loading = false;
      } catch (error) {
        state.error = 'Failed to load transactions';
        state.loading = false;
      }
    },
    addTransaction: (state, action: PayloadAction<Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>>) => {
      try {
        const newTransaction = addTransactionUtil(action.payload);
        // Check if transaction is in current month
        const transactionDate = new Date(newTransaction.date);
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
        const isCurrentMonth = transactionDate >= startOfMonth && transactionDate <= endOfMonth;
        
        if (isCurrentMonth) {
          state.transactions.unshift(newTransaction);
          if (newTransaction.type === 'income') {
            state.incomes.unshift(newTransaction);
          } else if (newTransaction.type === 'expense') {
            state.expenses.unshift(newTransaction);
          } else if (newTransaction.type === 'investment') {
            state.investments.unshift(newTransaction);
          }
        }
        state.summary = getDashboardSummary();
      } catch (error) {
        state.error = 'Failed to add transaction';
      }
    },
    updateTransaction: (state, action: PayloadAction<{ id: string; updates: Partial<Transaction> }>) => {
      try {
        const updated = updateTransactionUtil(action.payload.id, action.payload.updates);
        if (updated) {
          // Check if updated transaction is in current month
          const transactionDate = new Date(updated.date);
          const now = new Date();
          const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
          const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
          const isCurrentMonth = transactionDate >= startOfMonth && transactionDate <= endOfMonth;
          
          // Remove from all arrays first
          state.transactions = state.transactions.filter(t => t.id !== updated.id);
          state.incomes = state.incomes.filter(t => t.id !== updated.id);
          state.expenses = state.expenses.filter(t => t.id !== updated.id);
          state.investments = state.investments.filter(t => t.id !== updated.id);
          
          // Add back only if it's in current month
          if (isCurrentMonth) {
            state.transactions.unshift(updated);
            if (updated.type === 'income') {
              state.incomes.unshift(updated);
            } else if (updated.type === 'expense') {
              state.expenses.unshift(updated);
            } else if (updated.type === 'investment') {
              state.investments.unshift(updated);
            }
          }
          state.summary = getDashboardSummary();
        }
      } catch (error) {
        state.error = 'Failed to update transaction';
      }
    },
    deleteTransaction: (state, action: PayloadAction<string>) => {
      try {
        const deleted = deleteTransactionUtil(action.payload);
        if (deleted) {
          state.transactions = state.transactions.filter(t => t.id !== action.payload);
          state.incomes = state.incomes.filter(t => t.id !== action.payload);
          state.expenses = state.expenses.filter(t => t.id !== action.payload);
          state.investments = state.investments.filter(t => t.id !== action.payload);
          state.summary = getDashboardSummary();
        }
      } catch (error) {
        state.error = 'Failed to delete transaction';
      }
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  fetchTransactions,
  addTransaction,
  updateTransaction,
  deleteTransaction,
  clearError,
} = dashboardSlice.actions;

export default dashboardSlice.reducer;

