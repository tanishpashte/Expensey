"use client";

import AddTransactionModal from "@/components/modals/AddTransactionModal";
import { Plus, Search, Filter, Trash2, Pencil } from "lucide-react";
import { useState } from "react";
import { deleteTransaction } from "./actions";
import toast from "react-hot-toast";

export default function TransactionsClient({
  initialData,
}: {
  initialData: any[];
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedTx, setSelectedTx] = useState<any>(null);

  const handleEdit = (tx: any) => {
    setSelectedTx(tx);
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setSelectedTx(null);
    setIsModalOpen(false);
  };

  const filteredTransactions = initialData.filter(
    (tx) =>
      tx.note?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.category?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="flex bg-black min-h-screen text-white">
      <div className="flex-1 p-8">
        {/* Top Section  */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Transactions</h1>
            <p className="text-zinc-400 mt-1">
              Viewing all transactions from database
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
          >
            <Plus size={20} />
            <span>Add Transaction</span>
          </button>
        </div>

        {/* Search Bar  */}
        <div className="flex gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-zinc-500"
              size={18}
            />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-zinc-600"
            />
          </div>
        </div>

        {/* Transactions List  */}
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
              {filteredTransactions.map((tx) => (
                <tr
                  key={tx.id}
                  className="border-b border-zinc-800/50 hover:bg-zinc-800/50 transition"
                >
                  <td className="p-4 font-medium">
                    {tx.note || "No description"}
                  </td>
                  <td className="p-4 text-zinc-400 text-sm">{tx.category}</td>
                  <td className="p-4 text-zinc-400 text-sm">
                    {new Date(tx.date).toLocaleDateString()}
                  </td>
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
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleEdit(tx)}
                      className="text-zinc-400 hover:text-blue-500 mr-4"
                    >
                      <Pencil size={16} />
                    </button>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => {
                        setSelectedId(tx.id);
                        setOpen(true);
                      }}
                      className="text-zinc-600 hover:text-red-500 transition-colors p-2"
                      title="Delete Transaction"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Delete confirmation  */}
        {open && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/50">
            <div className="bg-zinc-900 p-6 rounded-lg">
              <p>Are you sure you want to delete this?</p>

              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => setOpen(false)}
                  className="px-3 py-1 bg-gray-700 rounded"
                >
                  Cancel
                </button>

                <button
                  onClick={async () => {
                    const result = await deleteTransaction(selectedId!);

                    if (!result.success) {
                      toast.error(result.error || "Something went wrong");
                    } else {
                      toast.success("Deleted");
                    }

                    setOpen(false);
                  }}
                  className="px-3 py-1 bg-red-500 text-white rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

        <AddTransactionModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          editData={selectedTx}
        />
      </div>
    </div>
  );
}
