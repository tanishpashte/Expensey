import { prisma } from "@/lib/prisma";
export async function getSubscriptions(userId: string) {
  try {
    const subscriptions = await prisma.subscription.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return { success: true, data: subscriptions };
  } catch (error: any) {
    console.error("Subscription Fetch Error: ", error.message);
    return { success: false, error: "Failed to fetch subscriptions" };
  }
}
