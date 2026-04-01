import { prisma } from "@/lib/prisma";

export async function getAnalyticsData(userId:string) {
  // const userId = "user_123";

  const [transactions, subscriptions] = await Promise.all([
    prisma.transaction.findMany({
      where: { userId },
      orderBy: { date: "asc" },
    }),
    prisma.subscription.findMany({ where: { userId, status: "ACTIVE" } }),
  ]);

  // Group by Category for Pie Chart
  const expenseMap: Record<string, number> = {};
  const incomeMap: Record<string, number> = {};
  transactions.forEach((t) => {
    if (t.type === "EXPENSE") {
      expenseMap[t.category] = (expenseMap[t.category] || 0) + t.amount;
    } else {
      incomeMap[t.category] = (incomeMap[t.category] || 0) + t.amount;
    }
  });
  const expenseCategoryData = Object.entries(expenseMap).map(
    ([name, value]) => ({ name, value }),
  );
  const incomeCategoryData = Object.entries(incomeMap).map(([name, value]) => ({
    name,
    value,
  }));

  // Group by Month for Trend Line
  const monthlyMap: Record<
    string,
    { month: string; income: number; expense: number }
  > = {};
  transactions.forEach((t) => {
    const month = new Date(t.date).toLocaleString("default", {
      month: "short",
    });
    if (!monthlyMap[month])
      monthlyMap[month] = { month, income: 0, expense: 0 };

    if (t.type === "INCOME") monthlyMap[month].income += t.amount;
    else monthlyMap[month].expense += t.amount;
  });

  return {
    expenseCategoryData,
    incomeCategoryData,
    trendData: Object.values(monthlyMap),
    totalExpense: transactions
      .filter((t) => t.type === "EXPENSE")
      .reduce((s, t) => s + t.amount, 0),
    subscriptionCount: subscriptions.length,
  };
}
