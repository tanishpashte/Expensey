"use client";

import { useState } from "react";
import { X, Calendar, Bell, ShieldCheck } from "lucide-react";
import { createSubscription, updateSubscription } from "@/app/subscriptions/actions";
import toast from "react-hot-toast";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  editData: any;
}

export default function AddSubscriptionModal({ isOpen, onClose, editData }: Props) {
  const [period, setPeriod] = useState<"MONTHLY" | "YEARLY">("MONTHLY");
  const [loading, setLoading] = useState(false);
  const isEdit = !!editData;

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const result = editData ? await updateSubscription(editData.id, formData) : await createSubscription(formData);
    // console.log(formData);
    if (result.success) {
      onClose();
      isEdit ? toast.success("Subscription edited") : toast.success("Subscription added");
    } else {
      toast.error(result.error || "Failed to add subscription");
    }

    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-zinc-900 border border-zinc-800 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-blue-500" size={20} />
            <h2 className="text-xl font-semibold text-white">
              {isEdit? "Edit Subscription" : "New Subscription"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-white transition"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleFormSubmit} className="p-6 space-y-5">
          {/* Service Name */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
              Service Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="e.g. Netflix, Adobe, AWS"
              defaultValue={editData?.name}
              className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition"
            />
          </div>

          {/* Amount & Period */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                Amount
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-sm">
                  ₹
                </span>
                <input
                  type="number"
                  name="amount"
                  defaultValue={editData?.amount}
                  placeholder="0.00"
                  className="w-full bg-black border border-zinc-800 rounded-xl pl-7 pr-4 py-2 text-sm text-white focus:outline-none focus:border-zinc-600"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                Billing Cycle
              </label>
              <select
                value={period}
                name="frequency"
                onChange={(e) => setPeriod(e.target.value as any)}
                defaultValue={editData?.frequency}
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-zinc-600 appearance-none cursor-pointer"
              >
                <option value="MONTHLY">Monthly</option>
                <option value="YEARLY">Yearly</option>
              </select>
            </div>
          </div>

          {/* Category  */}
          <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
            Category
          </label>
          <input
            name="category"
            placeholder="Category"
            defaultValue={editData?.category}
            className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white focus:border-blue-500 outline-none"
          />

          {/* First/Next Billing Date */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
              Next Billing Date
            </label>
            <div className="relative">
              <Calendar
                className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                size={16}
              />
              <input
                type="date"
                name="startDate"
                defaultValue={editData?.startDate}
                className="w-full bg-black border border-zinc-800 rounded-xl pl-11 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-zinc-600"
              />
            </div>
          </div>

          {/* Reminder Toggle */}
          <div className="flex items-center justify-between p-4 bg-blue-500/5 border border-blue-500/10 rounded-xl">
            <div className="flex items-center gap-3">
              <Bell className="text-blue-400" size={18} />
              <div>
                <p className="text-sm font-medium text-white">
                  Renewal Reminder
                </p>
                <p className="text-xs text-zinc-500">
                  Notify 2 days before charge
                </p>
              </div>
            </div>
            <input
              type="checkbox"
              className="w-4 h-4 rounded border-zinc-800 bg-zinc-900 accent-blue-600"
              defaultChecked
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-white text-black font-bold py-3 rounded-xl transition hover:bg-zinc-200 mt-2"
          >
            {loading? "Saving..." : (isEdit ? "Update Subscription":"Add Subscription")}
          </button>
        </form>
      </div>
    </div>
  );
}
