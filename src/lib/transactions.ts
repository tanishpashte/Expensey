import { prisma } from "@/lib/prisma";

export async function getTransactions() {
  try {
    const transactions = await prisma.transaction.findMany({
      where: {
        userId: "user_123", 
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