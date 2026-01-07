import React, { useEffect } from 'react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import { getMonthlyHistory, type MonthlyHistory } from '../../utils/mockData';
import { LuTrendingUp, LuTrendingDown, LuPiggyBank, LuWallet } from 'react-icons/lu';
import { formatCurrency } from '../../utils/helper';

const History = () => {
  const [monthlyData, setMonthlyData] = React.useState<MonthlyHistory[]>([]);

  useEffect(() => {
    const history = getMonthlyHistory();
    setMonthlyData(history);
  }, []);

  return (
    <DashboardLayout activeMenu={"History"}>
      <div className="p-3 sm:p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100">History</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm sm:text-base">View your financial history by month</p>
        </div>

        {/* Monthly History List */}
        {monthlyData.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/50 p-8 sm:p-12 text-center transition-colors">
            <LuWallet className="text-5xl sm:text-6xl text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400 text-base sm:text-lg mb-2">No historical data yet</p>
            <p className="text-gray-400 dark:text-gray-500 text-xs sm:text-sm">Historical data will appear here after the current month ends</p>
          </div>
        ) : (
          <div className="space-y-4">
            {monthlyData.map((month) => (
              <div key={month.month} className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/50 p-4 sm:p-6 transition-colors">
                {/* Month Header */}
                <div className="mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-gray-100">{month.monthName}</h2>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {/* Income */}
                  <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500 dark:border-green-400 transition-colors">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                        <LuTrendingUp className="text-green-600 dark:text-green-400 text-lg" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Income</p>
                        <p className="text-lg sm:text-xl font-bold text-green-600 dark:text-green-400">
                          {formatCurrency(month.income)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Expense */}
                  <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border-l-4 border-red-500 dark:border-red-400 transition-colors">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                        <LuTrendingDown className="text-red-600 dark:text-red-400 text-lg" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Expense</p>
                        <p className="text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
                          {formatCurrency(month.expense)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Investment */}
                  <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500 dark:border-purple-400 transition-colors">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                        <LuPiggyBank className="text-purple-600 dark:text-purple-400 text-lg" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Investment</p>
                        <p className="text-lg sm:text-xl font-bold text-purple-600 dark:text-purple-400">
                          {formatCurrency(month.investment)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Saving */}
                  <div className={`rounded-lg p-4 border-l-4 transition-colors ${
                    month.saving >= 0 
                      ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500 dark:border-blue-400' 
                      : 'bg-orange-50 dark:bg-orange-900/20 border-orange-500 dark:border-orange-400'
                  }`}>
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        month.saving >= 0 ? 'bg-blue-100 dark:bg-blue-900/30' : 'bg-orange-100 dark:bg-orange-900/30'
                      }`}>
                        <LuWallet className={`text-lg ${
                          month.saving >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-orange-600 dark:text-orange-400'
                        }`} />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Saving</p>
                        <p className={`text-lg sm:text-xl font-bold ${
                          month.saving >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-orange-600 dark:text-orange-400'
                        }`}>
                          {formatCurrency(month.saving)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default History;

