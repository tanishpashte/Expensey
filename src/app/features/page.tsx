import Link from "next/link";

const CURRENT_FEATURES = [
  {
    title: "Dual Auth System",
    description: "Secure access via Google OAuth 2.0 or traditional Email/Password credentials.",
    status: "Live",
  },
  {
    title: "Dynamic Dashboard",
    description: "Real-time financial overview with personalized data fetching via Prisma 7.",
    status: "Live",
  },
  {
    title: "JWT Session Management",
    description: "Stateless authentication optimized for Edge runtime performance.",
    status: "Live",
  },
];

const UPCOMING_FEATURES = [
  {
    title: "Budgeting",
    description: "Set budgets for all categories.",
    status: "In Pipeline",
  },
  {
    title: "Custom Categories",
    description: "Add categories of your choice.",
    status: "Coming Soon",
  },
  {
    title: "Email Verification",
    description: "Verify your email for resetting your password.",
    status: "Coming Soon",
  },
  {
    title: "Light Theme",
    description: "For those who prefer it",
    status: "Coming Soon",
  },
  {
    title: "Export data",
    description: "Download your data into csv or xlsx formats",
    status: "Coming Soon",
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-black text-white p-8 md:p-24">
      <div className="max-w-5xl mx-auto">
        <header className="mb-20">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">CAPABILITIES</h1>
          <p className="text-zinc-500 text-lg">The technical stack and roadmap for EXPENSE MANAGER .</p>
        </header>

        {/* Current Features */}
        <section className="mb-24">
          <h2 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-8 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Current Build
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CURRENT_FEATURES.map((f, i) => (
              <div key={i} className="p-8 bg-zinc-900/40 border border-zinc-800 rounded-3xl hover:border-zinc-700 transition-colors">
                <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Upcoming Features */}
        <section>
          <h2 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-8 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-500"></span>
            On the Horizon
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 opacity-70">
            {UPCOMING_FEATURES.map((f, i) => (
              <div key={i} className="p-8 border border-dashed border-zinc-800 rounded-3xl">
                <h3 className="text-xl font-bold mb-2 text-zinc-300">{f.title}</h3>
                <p className="text-zinc-600 text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-32 pt-8 border-t border-zinc-900 flex justify-between items-center">
          <Link href="/" className="text-sm text-zinc-500 hover:text-white transition-colors">
            ← Back to Home
          </Link>
          <Link href="/auth" className="px-6 py-2 bg-white text-black font-bold rounded-full text-sm">
            Try Now
          </Link>
        </footer>
      </div>
    </div>
  );
}