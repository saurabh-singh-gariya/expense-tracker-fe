import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { type AppDispatch, type RootState } from '../../store/store';
import { fetchTransactions, addTransaction, updateTransaction, deleteTransaction } from '../../store/dashboardSlice';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import { LuTrendingUp, LuPlus, LuPencil, LuTrash2 , LuPiggyBank} from 'react-icons/lu';
import type { Transaction } from '../../types/type';
import { INVESTMENT_CATEGORIES } from '../../utils/mockData';
import { toast } from 'react-toastify';
import { formatCurrency, formatDate } from '../../utils/helper';

const Investment = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { investments, loading } = useSelector((state: RootState) => state.dashboard);
  const [showModal, setShowModal] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [formData, setFormData] = useState({
    category: INVESTMENT_CATEGORIES[0],
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    dispatch(fetchTransactions());
  }, [dispatch]);

  const handleOpenModal = (transaction?: Transaction) => {
    if (transaction) {
      setEditingTransaction(transaction);
      setFormData({
        category: transaction.category,
        amount: transaction.amount.toString(),
        description: transaction.description,
        date: transaction.date,
      });
    } else {
      setEditingTransaction(null);
      setFormData({
        category: INVESTMENT_CATEGORIES[0],
        amount: '',
        description: '',
        date: new Date().toISOString().split('T')[0],
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingTransaction(null);
    setFormData({
      category: INVESTMENT_CATEGORIES[0],
      amount: '',
      description: '',
      date: new Date().toISOString().split('T')[0],
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.amount || !formData.description || !formData.date) {
      toast.error('Please fill all fields');
      return;
    }

    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    if (editingTransaction) {
      dispatch(updateTransaction({
        id: editingTransaction.id,
        updates: {
          category: formData.category,
          amount,
          description: formData.description,
          date: formData.date,
        },
      }));
      toast.success('Investment updated successfully');
    } else {
      dispatch(addTransaction({
        type: 'investment',
        category: formData.category,
        amount,
        description: formData.description,
        date: formData.date,
      }));
      toast.success('Investment added successfully');
    }
    
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this investment?')) {
      dispatch(deleteTransaction(id));
      toast.success('Investment deleted successfully');
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Gold ETF': 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
      'Stocks': 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
      'MF': 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
      'Silver': 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300',
      'Other': 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400',
    };
    return colors[category] || colors.Other;
  };

  const totalInvestment = investments.reduce((sum, investment) => sum + investment.amount, 0);

  return (
    <DashboardLayout activeMenu={"Investments"}>
      <div className="p-3 sm:p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100">Investments</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm sm:text-base">Manage your investment transactions</p>
          </div>
          <button
            onClick={() => handleOpenModal()}
            className="flex items-center justify-center gap-2 bg-primary text-white px-3 sm:px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors w-full sm:w-auto"
          >
            <LuPlus className="text-lg sm:text-xl" />
            <span className="text-sm sm:text-base">Add Investment</span>
          </button>
        </div>

        {/* Total Investment Card */}
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 dark:from-purple-600 dark:to-purple-700 rounded-lg shadow-md dark:shadow-gray-900/50 p-4 sm:p-6 mb-6 text-white transition-colors">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <p className="text-purple-100 dark:text-purple-200 text-xs sm:text-sm font-medium mb-1">Total Investments</p>
              <p className="text-2xl sm:text-3xl font-bold truncate">
                {loading ? '...' : formatCurrency(totalInvestment)}
              </p>
            </div>
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 dark:bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm flex-shrink-0 ml-2">
              <LuPiggyBank className="text-2xl sm:text-3xl" />
            </div>
          </div>
        </div>

        {/* Investment List */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/50 p-4 sm:p-6 transition-colors">
          {loading ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400 text-sm sm:text-base">Loading investments...</div>
          ) : investments.length === 0 ? (
            <div className="text-center py-8 sm:py-12">
              <LuPiggyBank className="text-5xl sm:text-6xl text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400 text-base sm:text-lg mb-2">No investment transactions yet</p>
              <p className="text-gray-400 dark:text-gray-500 text-xs sm:text-sm mb-4">Start by adding your first investment</p>
              <button
                onClick={() => handleOpenModal()}
                className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm sm:text-base"
              >
                Add Investment
              </button>
            </div>
          ) : (
            <>
              {/* Desktop Table View */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Description</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Category</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Date</th>
                      <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Amount</th>
                      <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {investments.map((investment: Transaction) => (
                      <tr key={investment.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                        <td className="py-3 px-4">
                          <p className="font-medium text-gray-800 dark:text-gray-100">{investment.description}</p>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(investment.category)}`}>
                            {investment.category}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-400 text-sm">
                          {formatDate(investment.date)}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <span className="font-semibold text-purple-600 dark:text-purple-400">
                            {formatCurrency(investment.amount)}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => handleOpenModal(investment)}
                              className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                              title="Edit"
                            >
                              <LuPencil />
                            </button>
                            <button
                              onClick={() => handleDelete(investment.id)}
                              className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                              title="Delete"
                            >
                              <LuTrash2 />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden space-y-3">
                {investments.map((investment: Transaction) => (
                  <div key={investment.id} className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 border border-gray-200 dark:border-gray-600 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-800 dark:text-gray-100 text-sm mb-1 truncate">{investment.description}</p>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(investment.category)}`}>
                          {investment.category}
                        </span>
                      </div>
                      <span className="font-semibold text-purple-600 dark:text-purple-400 text-base ml-2 flex-shrink-0">
                        {formatCurrency(investment.amount)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 dark:text-gray-400">{formatDate(investment.date)}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleOpenModal(investment)}
                          className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <LuPencil className="text-lg" />
                        </button>
                        <button
                          onClick={() => handleDelete(investment.id)}
                          className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <LuTrash2 className="text-lg" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Add/Edit Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 p-4" onClick={handleCloseModal}>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 sm:p-6 w-full max-w-md max-h-[90vh] overflow-y-auto transition-colors" onClick={(e) => e.stopPropagation()}>
              <h2 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">
                {editingTransaction ? 'Edit Investment' : 'Add Investment'}
              </h2>
              <form onSubmit={handleSubmit}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    >
                      {INVESTMENT_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Amount</label>
                    <input
                      type="number"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Enter amount"
                      min="0"
                      step="0.01"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                    <input
                      type="text"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Enter description"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date</label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    {editingTransaction ? 'Update' : 'Add'} Investment
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Investment;

