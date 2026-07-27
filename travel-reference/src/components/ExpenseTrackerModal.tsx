import React, { useState } from 'react';
import { X, Wallet, Plus, ArrowUpRight, DollarSign, PieChart } from 'lucide-react';

interface ExpenseTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ExpenseItem {
  id: string;
  category: string;
  amount: number;
  date: string;
}

export const ExpenseTrackerModal: React.FC<ExpenseTrackerModalProps> = ({ isOpen, onClose }) => {
  const [budget, setBudget] = useState(2500);
  const [expenses, setExpenses] = useState<ExpenseItem[]>([
    { id: '1', category: 'Flights to Paris', amount: 899, date: '12 Jun' },
    { id: '2', category: 'Hotel Resort Deposit', amount: 450, date: '13 Jun' },
    { id: '3', category: 'Dining & Food', amount: 120, date: '14 Jun' },
  ]);
  const [newCategory, setNewCategory] = useState('');
  const [newAmount, setNewAmount] = useState('');

  if (!isOpen) return null;

  const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const remaining = budget - totalSpent;

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategory || !newAmount) return;
    setExpenses([
      ...expenses,
      {
        id: Date.now().toString(),
        category: newCategory,
        amount: parseFloat(newAmount),
        date: 'Today'
      }
    ]);
    setNewCategory('');
    setNewAmount('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-sky-100 p-6 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg">Trip Expense Wallet</h3>
              <p className="text-xs text-gray-500">Track and manage travel budget</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 text-gray-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Budget Summary Card */}
        <div className="my-4 p-4 bg-gradient-to-r from-sky-600 to-sky-500 rounded-2xl text-white space-y-3">
          <div className="flex justify-between items-center text-xs text-sky-100">
            <span>Total Trip Budget</span>
            <span className="font-bold">${budget}</span>
          </div>
          <div className="flex justify-between items-baseline">
            <div>
              <span className="text-[10px] text-sky-100 uppercase block">Total Spent</span>
              <span className="text-2xl font-black">${totalSpent}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-sky-100 uppercase block">Remaining</span>
              <span className="text-xl font-bold text-emerald-200">${remaining}</span>
            </div>
          </div>
          {/* Progress Bar */}
          <div className="w-full bg-sky-800/50 rounded-full h-2 overflow-hidden">
            <div
              className="bg-emerald-300 h-2 rounded-full transition-all"
              style={{ width: `${Math.min((totalSpent / budget) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* Add Expense Form */}
        <form onSubmit={handleAddExpense} className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Expense item (e.g. Taxi)"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            className="flex-1 px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <input
            type="number"
            placeholder="$ Amount"
            value={newAmount}
            onChange={(e) => setNewAmount(e.target.value)}
            className="w-24 px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <button
            type="submit"
            className="px-3 py-2 bg-sky-600 text-white rounded-xl text-xs font-bold hover:bg-sky-700 flex items-center justify-center"
          >
            <Plus className="w-4 h-4" />
          </button>
        </form>

        {/* Recent Expenses List */}
        <div className="overflow-y-auto space-y-2 flex-1 pr-1">
          <span className="text-xs font-semibold text-gray-500 uppercase">Recent Transactions</span>
          {expenses.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl text-xs">
              <div>
                <span className="font-semibold text-gray-900 block">{item.category}</span>
                <span className="text-gray-400 text-[10px]">{item.date}</span>
              </div>
              <span className="font-bold text-gray-900">-${item.amount}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
