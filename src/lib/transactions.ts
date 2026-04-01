import { prisma } from "@/lib/prisma";

export async function getTransactions(userId: string) {
  try {
    const transactions = await prisma.transaction.findMany({
      where: {
        userId,
      },
      orderBy: {
        date: "desc",
      },
    });

    return { success: true, data: transactions };
  } catch (error: any) {
    console.error("Prisma Fetch Error:", error.message);
    return { success: false, error: "Failed to fetch transactions" };
  }
}
