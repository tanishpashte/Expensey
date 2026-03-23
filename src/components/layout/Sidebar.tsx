import { IoWalletOutline } from "react-icons/io5";
import { IoGridOutline } from "react-icons/io5";
import { FaRegCreditCard } from "react-icons/fa6";
import { GrTransaction } from "react-icons/gr";
import { TbBrandGoogleAnalytics } from "react-icons/tb";
import { IoMdSettings } from "react-icons/io";
import { IoMdHelpCircleOutline } from "react-icons/io";

export default function Sidebar(){
    return (
        <div className="bg-zinc-900 h-screen px-6 py-4">
            <div className="flex items-center gap-2 mb-12">
                <IoWalletOutline size={20} className=""/>
                <div className="text-xl font-bold">EXPENSEY</div>
            </div>
            <div>
                <div className="flex items-center gap-2 px-4 my-8 text-lg"><IoGridOutline /> Dashboard</div>
                <div className="flex items-center gap-2 px-4 my-8 text-lg"><FaRegCreditCard />Subscriptions</div>
                <div className="flex items-center gap-2 px-4 my-8 text-lg"><GrTransaction />Transactions</div>
                <div className="flex items-center gap-2 px-4 my-8 text-lg"><TbBrandGoogleAnalytics />Analytics</div>
                <div className="flex items-center gap-2 px-4 my-8 text-lg"><IoMdSettings />Settings</div>
                <div className="flex items-center gap-2 px-4 my-8 text-lg"><IoMdHelpCircleOutline />Help & Support</div>
            </div>
        </div>
    )
}