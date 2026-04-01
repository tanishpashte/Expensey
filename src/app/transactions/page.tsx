import { getTransactions } from "@/lib/transactions";
import TransactionsClient from "./TransactionsClient";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function TransactionsPage() {
  const session = await auth();
  if (!session || !session.user?.id) redirect("/auth");

  const userId = session.user.id;
  const result = await getTransactions(userId);

  if (!result.success) {
    return (
      <div className="p-8 text-red-500 bg-black min-h-screen">
        Error loading transactions: {result.error}
      </div>
    );
  }

  return <TransactionsClient initialData={result.data || []} />;
}
