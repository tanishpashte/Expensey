import { getDashboardData } from "@/lib/dashboard";
import StatCard from "@/components/dashboard/StatCard";
import ExpenseChart from "@/components/dashboard/ExpenseChart";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { handleSignOut } from "../auth/actions";
import { LogOut } from "lucide-react";

export default async function DashboardPage() {
  const session = await auth();
  if (!session || !session.user?.id) redirect("/auth");
  
  const userId = session.user.id;
  const data = await getDashboardData(userId);

  return (
    <div className="p-8 space-y-8 bg-black min-h-screen text-white">
      <header>
        <h1 className="text-3xl font-bold">Financial Overview</h1>
        <p className="text-zinc-500">Welcome back, {session.user?.name}.</p>
        <div className="flex justify-between items-center mb-12">
          <form action={handleSignOut}>
            <button
              type="submit"
              className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-400 hover:text-red-500 hover:border-red-500/50 transition-all shadow-lg"
            >
              <LogOut size={18} />
              <span className="font-medium text-sm">Logout</span>
            </button>
          </form>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Current Balance"
          value={data.balance}
          color="text-blue-500"
        />
        <StatCard
          title="Monthly Expenses"
          value={data.totalExpenses}
          color="text-red-500"
        />
        <StatCard
          title="Subscription Burn"
          value={data.monthlySubBurn}
          color="text-orange-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart Section */}
        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
          <h3 className="text-lg font-semibold mb-6">Spending Analytics</h3>
          <div className="h-[300px]">
            <ExpenseChart data={data.categoryData} />
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
          <h3 className="text-lg font-semibold mb-6">Recent Transactions</h3>
          <div className="space-y-4">
            {data.recentTransactions.map((tx) => (
              <div
                key={tx.id}
                className="flex justify-between items-center p-3 hover:bg-zinc-800/50 rounded-xl transition"
              >
                <div>
                  <p className="font-medium">{tx.category}</p>
                  <p className="text-xs text-zinc-500">
                    {new Date(tx.date).toLocaleDateString()}
                  </p>
                </div>
                <span
                  className={
                    tx.type === "INCOME" ? "text-emerald-500" : "text-zinc-400"
                  }
                >
                  {tx.type === "INCOME" ? "+" : "-"}₹{tx.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
