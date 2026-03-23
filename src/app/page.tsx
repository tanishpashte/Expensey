import Sidebar from "@/components/layout/Sidebar";
import DashboardCards from "@/components/DashboardCards";



export default function Dashboard() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="p-8 w-full">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <DashboardCards className="my-4" />
      </div>
    </div>
  );
}
