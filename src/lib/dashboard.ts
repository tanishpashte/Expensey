import { prisma } from "@/lib/prisma";

export async function getDashboardData() {
  const [transactions, subscriptions, recentTransactions] = await Promise.all([
    prisma.transaction.findMany({ where: { userId: "user_123" } }),
    prisma.subscription.findMany({
      where: { userId: "user_123", status: "ACTIVE" },
    }),
    prisma.transaction.findMany({
      where: { userId: "user_123" },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  const totalIncome = transactions
    .filter((t) => t.type === "INCOME")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "EXPENSE")
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlySubBurn = subscriptions.reduce((sum, s) => {
    return sum + (s.frequency === "YEARLY" ? s.amount / 12 : s.amount);
  }, 0);

  const categoryData = transactions
    .filter((tx) => tx.type === "EXPENSE")
    .reduce((acc: any[], curr) => {
      const existing = acc.find((item) => item.category === curr.category);

      if (existing) {
        existing.amount += Number(curr.amount);
      } else {
        acc.push({ category: curr.category, amount: Number(curr.amount) });
      }

      return acc;
    }, []);

  return {
    balance: totalIncome - totalExpenses - monthlySubBurn,
    totalExpenses,
    monthlySubBurn,
    categoryData,
    recentTransactions,
  };
}
