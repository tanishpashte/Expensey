import { getSubscriptions } from "@/lib/subscriptions";
import SubscriptionsClient from "./SubscriptionsClient";

export default async function SubscriptionsPage() {
  const result = await getSubscriptions();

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
      
      {/* Passing data to the UI component */}
      <SubscriptionsClient initialData={result.data || []} />
    </div>
  );
}