export interface LoginPayload {
  email: string;
  password: string;
}

export interface User {
  id: number;
  fullName: string;
  email: string;
  profileImageUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Transaction {
  id: string;
  type: 'income' | 'expense' | 'investment';
  category: string;
  amount: number;
  description: string;
  date: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface DashboardSummary {
  totalIncome: number;
  totalExpense: number;
  totalInvestment: number;
  balance: number;
}