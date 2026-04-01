"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createSubscription(formData: FormData) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) throw new Error("Unauthorized");
  try {

    // console.log("Attempting to save to DB...");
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
          connect: { id: userId },
        },
      },
    });
    revalidatePath("/subscriptions");
    console.log("Subscription was added!");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function deleteSubscription(id: string) {
  try {
    await prisma.subscription.delete({
      where: { id },
    });

    revalidatePath("/subscriptions");
    revalidatePath("/"); // Update dashboard stats

    return { success: true };
  } catch (error: any) {
    console.error("Delete Subscription Error:", error.message);
    return { success: false, error: "Failed to delete subscription" };
  }
}

export async function updateSubscription(id: string, formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const amount = formData.get("amount") as string;
    const category = formData.get("category") as string;
    const frequency = formData.get("frequency") as string;
    const startDate = formData.get("startDate") as string;

    await prisma.subscription.update({
      where: { id },
      data: {
        name,
        amount: parseFloat(amount),
        category: category || "General",
        frequency: frequency as any,
        startDate: startDate ? new Date(startDate) : undefined,
      },
    });

    revalidatePath("/subscriptions");
    return { success: true };
  } catch (error: any) {
    console.error("Update Error:", error.message);
    return { success: false, error: error.message };
  }
}
