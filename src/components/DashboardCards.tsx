import { DollarSign, TrendingUp, CreditCard, Wallet } from "lucide-react";

const cards = [
  {
    title: "Total Balance",
    value: "₹12,500",
    icon: DollarSign,
  },
  {
    title: "Income",
    value: "₹20,000",
    icon: TrendingUp,
  },
  {
    title: "Expenses",
    value: "₹7,500",
    icon: CreditCard,
  },
  {
    title: "Savings",
    value: "₹12,500",
    icon: Wallet,
  },
];

export default function DashboardCards({ className }: { className?: string }) {
  return (
    <div className={`${className} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 h-5 w-full`}>
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <div
            key={i}
            className="flex items-center gap-4 p-4 rounded-xl bg-zinc-900 border border-zinc-800 shadow-sm"
          >
            <div className="p-3 rounded-lg bg-zinc-800">
              <Icon className="w-6 h-6 text-white" />
            </div>

            <div>
              <p className="text-sm text-zinc-400">{card.title}</p>
              <p className="text-xl font-bold text-white">{card.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
