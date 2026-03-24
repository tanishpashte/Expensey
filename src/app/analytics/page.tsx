import { BarChart3, PieChart, TrendingDown, TrendingUp } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="text-zinc-400">Insights into your spending habits and net worth.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="h-64 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center border-dashed">
           <div className="text-center text-zinc-600">
             <BarChart3 className="mx-auto mb-2 opacity-20" size={40} />
             <p className="text-sm italic">Spending over time chart coming soon...</p>
           </div>
        </div>
        <div className="h-64 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center border-dashed">
           <div className="text-center text-zinc-600">
             <PieChart className="mx-auto mb-2 opacity-20" size={40} />
             <p className="text-sm italic">Category distribution chart coming soon...</p>
           </div>
        </div>
      </div>
    </div>
  );
}