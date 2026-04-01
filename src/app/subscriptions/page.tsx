import { getSubscriptions } from "@/lib/subscriptions";
import SubscriptionsClient from "./SubscriptionsClient";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function SubscriptionsPage() {
  const session = await auth();
  if (!session || !session.user?.id) redirect("/auth");

  const userId = session.user.id;
  const result = await getSubscriptions(userId);

  if (!result.success) {
    return <div className="p-8 text-red-500">Error: {result.error}</div>;
  }

  return (
    <div className="p-8 bg-black min-h-screen text-white">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Subscriptions</h1>
          <p className="text-zinc-400 mt-1">Manage your recurring bills</p>
        </div>
      </div>

      <SubscriptionsClient initialData={result.data || []} />
    </div>
  );
}
