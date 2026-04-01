"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
// import { TransactionType } from "@prisma/client";
import { TransactionType } from "@/generated/prisma";
import { auth } from "@/auth";

export async function createTransaction(formData: FormData) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) throw new Error("Unauthorized");
  try {
    const amountRaw = formData.get("amount") as string;
    const typeRaw = formData.get("type") as string;
    const category = formData.get("category") as string;
    const note = formData.get("description") as string;
    const dateRaw = formData.get("date") as string;

    if (!amountRaw || isNaN(parseFloat(amountRaw))) {
      return { success: false, error: "Please enter a valid amount." };
    }
    if (!typeRaw) {
      return { success: false, error: "Transaction type is missing." };
    }

    await prisma.transaction.create({
      data: {
        amount: parseFloat(amountRaw),
        type: typeRaw as TransactionType,
        category: category || "General",
        note: note,
        date: dateRaw ? new Date(dateRaw) : new Date(),
        user: {
          connect: {
            id: userId,
          },
        },
      },
    });

    revalidatePath("/transactions");
    revalidatePath("/");

    return { success: true };
  } catch (error: any) {
    console.error("Action Error:", error.message);
    return { success: false, error: error.message };
  }
}

export async function deleteTransaction(transactionId: string) {
  try {
    await prisma.transaction.delete({
      where: {
        id: transactionId,
      },
    });

    revalidatePath("/transactions");
    revalidatePath("/");

    return { success: true };
  } catch (error: any) {
    console.error("❌ Delete Error:", error.message);
    return { success: false, error: "Failed to delete transaction" };
  }
}

export async function updateTransaction(id: string, formData: FormData) {
  try {
    const amount = formData.get("amount") as string;
    const note = formData.get("description") as string;
    const category = formData.get("category") as string;
    const type = formData.get("type") as string;
    const dateRaw = formData.get("date") as string;

    await prisma.transaction.update({
      where: { id },
      data: {
        amount: parseFloat(amount),
        note: note,
        category: category || "General",
        type: type as any,
        date: dateRaw ? new Date(dateRaw) : undefined,
      },
    });

    revalidatePath("/transactions");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
