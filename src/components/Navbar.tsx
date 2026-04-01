import { Wallet } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full py-6 px-8 flex justify-between items-center border-b border-zinc-900 bg-black/50 backdrop-blur-md sticky top-0 z-50">
      <Link href="/" className="flex gap-2 items-center text-xl font-bold tracking-tighter">
        <Wallet size={20} />
        EXPENSEY
      </Link>
      
      <div className="flex items-center gap-6">
        <Link 
          href="/features" 
          className="text-zinc-400 hover:text-white transition-colors text-sm font-medium"
        >
          Features
        </Link>
        <Link 
          href="/auth" 
          className="px-5 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-zinc-200 transition-all"
        >
          Sign In
        </Link>
      </div>
    </nav>
  );
}