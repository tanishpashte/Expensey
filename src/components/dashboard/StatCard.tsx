export default function StatCard({ title, value, color }: { title: string, value: number, color: string }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl">
      <p className="text-zinc-500 text-sm font-medium uppercase tracking-wider">{title}</p>
      <p className={`text-3xl font-bold mt-2 ${color}`}>
        ₹{value.toLocaleString('en-IN')}
      </p>
    </div>
  );
}