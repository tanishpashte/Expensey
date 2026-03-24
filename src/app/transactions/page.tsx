"use client";

import AddTransactionModal from "@/components/modals/AddTransactionModal";
import { Plus, Search, Filter } from "lucide-react";
import { useState } from "react";

// Mock data
const recentTransactions = [
  {
    id: 1,
    description: "Grocery Store",
    amount: 2500,
    type: "EXPENSE",
    category: "Food",
    date: "Mar 24, 2026",
  },
  {
    id: 2,
    description: "Salary",
    amount: 45000,
    type: "INCOME",
    category: "Salary",
    date: "Mar 01, 2026",
  },
  {
    id: 3,
    description: "Internet Bill",
    amount: 999,
    type: "EXPENSE",
    category: "Utilities",
    date: "Mar 15, 2026",
  },
  {
    id: 4,
    description: "Transfer to Savings",
    amount: 5000,
    type: "TRANSFER",
    category: "Bank",
    date: "Mar 20, 2026",
  },
];

export default function TransactionsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div className="flex bg-black min-h-screen text-white">
      <div className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Transactions</h1>
            <p className="text-zinc-400 mt-1">
              Viewing all transactions for this month
            </p>
          </div>

          <button onClick={()=>setIsModalOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition">
            <Plus size={20} />
            <span>Add Transaction</span>
          </button>
        </div>

        <div className="flex gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-zinc-500"
              size={18}
            />
            <input
              type="text"
              placeholder="Search transactions..."
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-zinc-600"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm hover:bg-zinc-800 transition">
            <Filter size={16} />
            <span>Filter</span>
          </button>
        </div>

        {/* TRANSACTION LIST */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-400 text-sm">
                <th className="p-4 font-medium">Description</th>
                <th className="p-4 font-medium">Category</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((tx) => (
                <tr
                  key={tx.id}
                  className="border-b border-zinc-800/50 hover:bg-zinc-800/50 transition"
                >
                  <td className="p-4 font-medium">{tx.description}</td>
                  <td className="p-4 text-zinc-400 text-sm">{tx.category}</td>
                  <td className="p-4 text-zinc-400 text-sm">{tx.date}</td>
                  <td
                    className={`p-4 text-right font-medium ${
                      tx.type === "INCOME"
                        ? "text-emerald-400"
                        : tx.type === "EXPENSE"
                          ? "text-red-400"
                          : "text-blue-400"
                    }`}
                  >
                    {tx.type === "INCOME"
                      ? "+"
                      : tx.type === "EXPENSE"
                        ? "-"
                        : ""}
                    ₹{tx.amount.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <AddTransactionModal
            isOpen={isModalOpen}
            onClose={()=>setIsModalOpen(false)}
        />
      </div>
    </div>
  );
}
