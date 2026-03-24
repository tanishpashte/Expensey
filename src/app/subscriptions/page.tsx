"use client";

import AddSubscriptionModal from "@/components/modals/AddSubscriptionModal";
import { Plus, Calendar, Bell, CreditCard } from "lucide-react";
import { useState } from "react";

// Mock data
const subscriptions = [
  {
    id: 1,
    name: "Netflix",
    amount: 649,
    period: "Monthly",
    nextBilling: "Apr 12, 2026",
    icon: "🎬",
    color: "bg-red-500/10 text-red-500",
  },
  {
    id: 2,
    name: "Spotify",
    amount: 179,
    period: "Monthly",
    nextBilling: "Apr 05, 2026",
    icon: "🎵",
    color: "bg-emerald-500/10 text-emerald-500",
  },
  {
    id: 3,
    name: "Google One",
    amount: 1300,
    period: "Yearly",
    nextBilling: "Oct 20, 2026",
    icon: "☁️",
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    id: 4,
    name: "ChatGPT Plus",
    amount: 1650,
    period: "Monthly",
    nextBilling: "Apr 01, 2026",
    icon: "🤖",
    color: "bg-purple-500/10 text-purple-500",
  },
];

export default function SubscriptionsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const totalMonthly = subscriptions
    .filter((s) => s.period === "Monthly")
    .reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header Section */}
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Subscriptions</h1>
          <p className="text-zinc-400 mt-2">
            You are spending{" "}
            <span className="text-white font-semibold">
              ₹{totalMonthly.toLocaleString()}
            </span>{" "}
            per month on fixed subs.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-white text-black hover:bg-zinc-200 px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 transition"
        >
          <Plus size={18} />
          New Subscription
        </button>
      </div>

      {/* Subscription Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subscriptions.map((sub) => (
          <div
            key={sub.id}
            className="group bg-zinc-900 border border-zinc-800 p-6 rounded-2xl hover:border-zinc-600 transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-6">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${sub.color}`}
              >
                {sub.icon}
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">₹{sub.amount}</p>
                <p className="text-xs text-zinc-500 uppercase tracking-widest">
                  {sub.period}
                </p>
              </div>
            </div>

            <h3 className="text-lg font-bold mb-1">{sub.name}</h3>

            <div className="flex items-center gap-2 text-sm text-zinc-400 mb-6">
              <Calendar size={14} />
              <span>Next bill: {sub.nextBilling}</span>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 bg-zinc-800 hover:bg-zinc-700 py-2 rounded-lg text-sm font-medium transition">
                Edit
              </button>
              <button className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition text-zinc-400 hover:text-white">
                <Bell size={18} />
              </button>
            </div>
          </div>
        ))}

        {/* Add Card */}
        <button onClick={()=>setIsModalOpen(true)} className="border-2 border-dashed border-zinc-800 rounded-2xl flex flex-col items-center justify-center p-8 text-zinc-500 hover:text-zinc-300 hover:border-zinc-600 transition-colors group">
          <div className="p-3 rounded-full bg-zinc-900 mb-3 group-hover:scale-110 transition-transform">
            <CreditCard size={24} />
          </div>
          <p className="font-medium text-sm">Add Subscription</p>
        </button>
      </div>

      <AddSubscriptionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
