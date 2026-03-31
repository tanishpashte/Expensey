import Image from "next/image";
import dashboardPreview from "../../public/dashboardPreview.png";
export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center pt-20 pb-20 px-6 text-center">
      <h1 className="text-7xl md:text-9xl font-bold tracking-tighter mb-6 bg-linear-to-b from-white to-zinc-700 bg-clip-text text-transparent">
        EXPENSE MANAGER
      </h1>
      <p className="text-zinc-500 text-lg md:text-xl max-w-xl mx-auto mb-12">
        Minimalist financial tracking for you.
      </p>
      
      {/* Decorative terminal or preview image could go here */}
      <div className="w-full max-w-5xl bg-zinc-900/30 border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden">
        <div className="h-8 bg-zinc-900 border-b border-zinc-800 flex items-center px-4 gap-2">
          <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
          <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
          <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
        </div>
        <div className="flex justify-center h-full text-zinc-700 font-mono text-sm relative">
          <Image src={dashboardPreview} alt="Dashboard Preview" className="object-contain rounded-b-3xl rounded-t-none shadow-2xl border border-zinc-800 w-full h-auto" />
        </div>
      </div>
    </div>
  );
}