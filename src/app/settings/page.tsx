import { User, Bell, Lock, Database, Monitor } from "lucide-react";

export default function SettingsPage() {
  const sections = [
    { name: "Profile", icon: User, desc: "Manage your personal info and avatar" },
    { name: "Preferences", icon: Monitor, desc: "Theme, currency, and language settings" },
    { name: "Notifications", icon: Bell, desc: "Configure alerts and reminders" },
    { name: "Security", icon: Lock, desc: "Update password and 2FA" },
    { name: "Data", icon: Database, desc: "Export or clear your transaction history" },
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Settings</h1>
      
      <div className="space-y-4">
        {sections.map((s) => (
          <button key={s.name} className="w-full flex items-center gap-4 p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl hover:bg-zinc-800/50 transition text-left group">
            <div className="p-2 bg-zinc-800 rounded-lg group-hover:bg-blue-600/20 group-hover:text-blue-400 transition">
              <s.icon size={20} />
            </div>
            <div>
              <p className="font-medium text-white">{s.name}</p>
              <p className="text-sm text-zinc-500">{s.desc}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}