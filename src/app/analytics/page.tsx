import { getAnalyticsData } from "@/lib/analytics";
import AnalyticsClient from "./AnalyticsClient";

export default async function AnalyticsPage() {
  const data = await getAnalyticsData();

  return (
    <div className="p-8 bg-black min-h-screen text-white space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="text-zinc-500">Deep dive into your spending patterns</p>
      </div>

      <AnalyticsClient data={data} />
    </div>
  );
}