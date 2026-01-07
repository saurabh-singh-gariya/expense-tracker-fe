import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../../store/store";
import { fetchTransactions } from "../../store/dashboardSlice";
import DashboardLayout from "../../components/Layout/DashboardLayout";
import { LuTrendingUp, LuTrendingDown, LuWallet, LuPiggyBank } from "react-icons/lu";
import type { Transaction } from "../../types/type";
import { formatCurrency, formatDate } from "../../utils/helper";

const Home = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { transactions, summary, loading } = useSelector((state: RootState) => state.dashboard);

  useEffect(() => {
    dispatch(fetchTransactions());
  }, [dispatch]);

  // Get recent transactions (last 5)
  const recentTransactions = transactions.slice(0, 5);

  const getCategoryColor = (type: string, category: string) => {
    if (type === 'income') {
      return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
    }
    if (type === 'investment') {
      const investmentColors: Record<string, string> = {
        'Gold ETF': 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
        'Stocks': 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
        'MF': 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
        'Silver': 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300',
        'Other': 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400',
      };
      return investmentColors[category] || investmentColors.Other;
    }
    // Expense categories with different colors
    const colors: Record<string, string> = {
      Food: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400',
      Transport: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
      Shopping: 'bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-400',
      Bills: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
      Entertainment: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
      Health: 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400',
      Other: 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300',
    };
    return colors[category] || colors.Other;
  };

  return (
    <DashboardLayout activeMenu={"Dashboard"}>
      <div className="p-3 sm:p-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Total Income Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/50 p-4 sm:p-6 border-l-4 border-green-500 dark:border-green-400 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm font-medium mb-1">Total Income</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100 truncate">
                  {loading ? '...' : formatCurrency(summary.totalIncome)}
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-2">
                <LuTrendingUp className="text-green-600 dark:text-green-400 text-xl sm:text-2xl" />
              </div>
            </div>
          </div>

          {/* Total Expense Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/50 p-4 sm:p-6 border-l-4 border-red-500 dark:border-red-400 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm font-medium mb-1">Total Expenses</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100 truncate">
                  {loading ? '...' : formatCurrency(summary.totalExpense)}
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-2">
                <LuTrendingDown className="text-red-600 dark:text-red-400 text-xl sm:text-2xl" />
              </div>
            </div>
          </div>

          {/* Total Investment Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/50 p-4 sm:p-6 border-l-4 border-purple-500 dark:border-purple-400 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm font-medium mb-1">Total Investments</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100 truncate">
                  {loading ? '...' : formatCurrency(summary.totalInvestment)}
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center flex-shrink-0 ml-2">
                <LuPiggyBank className="text-purple-600 dark:text-purple-400 text-xl sm:text-2xl" />
              </div>
            </div>
          </div>

          {/* Balance Card */}
          <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/50 p-4 sm:p-6 border-l-4 transition-colors ${
            summary.balance >= 0 ? 'border-blue-500 dark:border-blue-400' : 'border-orange-500 dark:border-orange-400'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm font-medium mb-1">Balance</p>
                <p className={`text-xl sm:text-2xl font-bold truncate ${
                  summary.balance >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-orange-600 dark:text-orange-400'
                }`}>
                  {loading ? '...' : formatCurrency(summary.balance)}
                </p>
              </div>
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0 ml-2 ${
                summary.balance >= 0 ? 'bg-blue-100 dark:bg-blue-900/30' : 'bg-orange-100 dark:bg-orange-900/30'
              }`}>
                <LuWallet className={`text-xl sm:text-2xl ${
                  summary.balance >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-orange-600 dark:text-orange-400'
                }`} />
              </div>
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/50 p-4 sm:p-6 transition-colors">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">Recent Transactions</h2>
          
          {loading ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400 text-sm sm:text-base">Loading transactions...</div>
          ) : recentTransactions.length === 0 ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400 text-sm sm:text-base">No transactions yet</div>
          ) : (
            <div className="space-y-3">
              {recentTransactions.map((transaction: Transaction) => (
                <div
                  key={transaction.id}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors gap-3"
                >
                  <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                    <div className={`w-10 h-10 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      transaction.type === 'income' 
                        ? 'bg-green-100 dark:bg-green-900/30' 
                        : transaction.type === 'investment'
                        ? 'bg-purple-100 dark:bg-purple-900/30'
                        : 'bg-red-100 dark:bg-red-900/30'
                    }`}>
                      {transaction.type === 'income' ? (
                        <LuTrendingUp className="text-green-600 dark:text-green-400 text-lg sm:text-xl" />
                      ) : transaction.type === 'investment' ? (
                        <LuPiggyBank className="text-purple-600 dark:text-purple-400 text-lg sm:text-xl" />
                      ) : (
                        <LuTrendingDown className="text-red-600 dark:text-red-400 text-lg sm:text-xl" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-800 dark:text-gray-100 text-sm sm:text-base truncate">{transaction.description}</p>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getCategoryColor(transaction.type, transaction.category)}`}>
                          {transaction.category}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">{formatDate(transaction.date)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-left sm:text-right flex-shrink-0">
                    <p className={`font-semibold text-base sm:text-lg ${
                      transaction.type === 'income' 
                        ? 'text-green-600 dark:text-green-400' 
                        : transaction.type === 'investment'
                        ? 'text-purple-600 dark:text-purple-400'
                        : 'text-red-600 dark:text-red-400'
                    }`}>
                      {transaction.type === 'income' ? '+' : transaction.type === 'investment' ? '+' : '-'}
                      {formatCurrency(transaction.amount)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Home;
