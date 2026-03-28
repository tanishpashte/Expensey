"use server"

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createSubscription(formData: FormData) {
  try {
    console.log("Attempting to save to DB...");
    const name = formData.get("name") as string;
    const amount = formData.get("amount") as string;
    const category = formData.get("category") as string;
    const frequency = formData.get("frequency") as string;
    const startDate = formData.get("startDate") as string;

    if (!name || !amount) {
      return { success: false, error: "Name and Amount are required." };
    }

    await prisma.subscription.create({
      data: {
        name,
        amount: parseFloat(amount),
        category: category || "General",
        frequency: frequency as any,
        status: "ACTIVE",
        startDate: startDate ? new Date(startDate) : new Date(),
        user: {
          connect: { id: "user_123" },
        },
      },
    });
    revalidatePath("/subscriptions");
    console.log("Subscription was added!")
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
