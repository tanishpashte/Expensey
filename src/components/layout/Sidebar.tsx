"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IoWalletOutline } from "react-icons/io5";
import { IoGridOutline } from "react-icons/io5";
import { FaRegCreditCard } from "react-icons/fa6";
import { GrTransaction } from "react-icons/gr";
import { TbBrandGoogleAnalytics } from "react-icons/tb";
import { IoMdSettings } from "react-icons/io";
import { IoMdHelpCircleOutline } from "react-icons/io";

const menuItems = [
  { label: "Dashboard", icon: IoGridOutline, href: "/" },
  { label: "Transactions", icon: GrTransaction, href: "/transactions" },
  { label: "Subscriptions", icon: FaRegCreditCard, href: "/subscriptions" },
  { label: "Analytics", icon: TbBrandGoogleAnalytics, href: "/analytics" },
  { label: "Settings", icon: IoMdSettings, href: "/settings" },
  { label: "Help & Support", icon: IoMdHelpCircleOutline, href: "/support" },
];

export default function Sidebar() {
  const pathname = usePathname();
  console.log(pathname);
  return (
    <div className="bg-zinc-900 h-screen px-6 py-4 text-white">
      <div className="flex items-center gap-2 mb-12">
        <IoWalletOutline size={22} />
        <div className="text-xl font-bold">EXPENSEY</div>
      </div>

      <div className="flex flex-col gap-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-6 py-4 rounded-lg text-md hover:bg-zinc-800 cursor-pointer transition ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" 
                  : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
              }`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
