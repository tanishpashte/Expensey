import { getTransactions } from "@/lib/transactions";
import TransactionsClient from "./TransactionsClient";

export default async function TransactionsPage() {
  const result = await getTransactions();

  if (!result.success) {
    return (
      <div className="p-8 text-red-500 bg-black min-h-screen">
        Error loading transactions: {result.error}
      </div>
    );
  }

  return <TransactionsClient initialData={result.data || []} />;
}