import { IoWalletOutline } from "react-icons/io5";
import { IoGridOutline } from "react-icons/io5";
import { FaRegCreditCard } from "react-icons/fa6";
import { GrTransaction } from "react-icons/gr";
import { TbBrandGoogleAnalytics } from "react-icons/tb";
import { IoMdSettings } from "react-icons/io";
import { IoMdHelpCircleOutline } from "react-icons/io";

const menuItems = [
  { label: "Dashboard", icon: IoGridOutline },
  { label: "Subscriptions", icon: FaRegCreditCard },
  { label: "Transactions", icon: GrTransaction },
  { label: "Analytics", icon: TbBrandGoogleAnalytics },
  { label: "Settings", icon: IoMdSettings },
  { label: "Help & Support", icon: IoMdHelpCircleOutline },
];

export default function Sidebar() {
  return (
    <div className="bg-zinc-900 h-screen px-6 py-4 text-white">
      <div className="flex items-center gap-2 mb-12">
        <IoWalletOutline size={22} />
        <div className="text-xl font-bold">EXPENSEY</div>
      </div>

      <div className="flex flex-col gap-4">
        {menuItems.map((item, i) => {
          const Icon = item.icon;
          return (
            <div
              key={i}
              className="flex items-center gap-3 px-6 py-4 rounded-lg text-md hover:bg-zinc-800 cursor-pointer transition"
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}