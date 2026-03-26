"use client";

import { useState } from "react";
import { X, ArrowUpCircle, ArrowDownCircle, Repeat } from "lucide-react";
import { createTransaction, updateTransaction } from "@/app/transactions/actions";
import toast from "react-hot-toast";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  editData?: any;
}

export default function AddTransactionModal({ isOpen, onClose, editData }: Props) {
  const [type, setType] = useState<"EXPENSE" | "INCOME" | "TRANSFER">(
    "EXPENSE",
  );
  const [loading, setLoading] = useState(false);
  const isEdit = !!editData;

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const result = isEdit ? await updateTransaction(editData.id, formData): await createTransaction(formData);
    // console.log(formData);
    if (result.success) {
      onClose();
      isEdit ? toast.success("Transaction edited") : toast.success("Transaction added");
    } else {
      toast.error(result.error || "Failed to add transaction");
    }

    setLoading(false);
  };

  const formatDateForInput = (date: Date | string | undefined) => {
    if (!date) return "";
    const d = new Date(date);
    return d.toISOString().split("T")[0];
  };

  if (!isOpen) return null;
  const transactionTypes = [
    {
      id: "EXPENSE",
      label: "Expense",
      icon: ArrowDownCircle,
      color: "text-red-400",
    },
    {
      id: "INCOME",
      label: "Income",
      icon: ArrowUpCircle,
      color: "text-emerald-400",
    },
    { id: "TRANSFER", label: "Transfer", icon: Repeat, color: "text-blue-400" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-zinc-900 border border-zinc-800 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-zinc-800">
          <h2 className="text-xl font-semibold">{isEdit ? "Edit Transaction" : "Add Transaction"}</h2>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-white transition"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleFormSubmit} className="p-6 space-y-5">
          {/* Type Selector */}
          <input type="hidden" name="type" defaultValue={editData?.type} value={type} />
          <div className="flex p-1 bg-black rounded-xl border border-zinc-800">
            {transactionTypes.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setType(t.id as any)}
                className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-lg transition ${
                  type === t.id
                    ? "bg-zinc-800 text-white shadow-sm"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <t.icon size={16} className={type === t.id ? t.color : ""} />
                {t.label}
              </button>
            ))}
          </div>

          {/* Amount Input */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
              Amount
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 text-lg">
                ₹
              </span>
              <input
                name="amount"
                type="number"
                defaultValue={editData?.amount}
                placeholder="0.00"
                className="w-full bg-black border border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-xl font-bold focus:outline-none focus:border-blue-500 transition"
              />
            </div>
          </div>

          {/* Category & Date */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                Category
              </label>
              <select name="category" defaultValue={editData?.category || "Food"} className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-zinc-600">
                <option>Food</option>
                <option>Rent</option>
                <option>Transport</option>
                <option>Shopping</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                Date
              </label>
              <input
                name="date"
                type="date"
                defaultValue={editData?.date}
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-zinc-600 color-white"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
              Description
            </label>
            <input
              name="description"
              defaultValue={editData?.note}
              type="text"
              placeholder="What was this for?"
              className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-zinc-600"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition shadow-lg shadow-blue-900/20 mt-4"
          >
            {loading ? "Saving..." : "Save Transaction"}
          </button>
        </form>
      </div>
    </div>
  );
}
