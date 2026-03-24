import { MessageCircle, FileText, LifeBuoy } from "lucide-react";

export default function SupportPage() {
  return (
    <div className="p-8 max-w-4xl mx-auto text-center mt-12">
      <div className="w-16 h-16 bg-blue-600/10 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
        <LifeBuoy size={32} />
      </div>
      <h1 className="text-3xl font-bold mb-2">How can we help?</h1>
      <p className="text-zinc-400 mb-10 text-lg">Search our docs or reach out to the team.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl hover:border-zinc-700 transition cursor-pointer">
          <FileText className="mb-4 text-zinc-500" />
          <h3 className="font-bold mb-1">Documentation</h3>
          <p className="text-sm text-zinc-500">Read guides on how to manage your expenses.</p>
        </div>
        <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl hover:border-zinc-700 transition cursor-pointer">
          <MessageCircle className="mb-4 text-zinc-500" />
          <h3 className="font-bold mb-1">Contact Us</h3>
          <p className="text-sm text-zinc-500">Get in touch with our support engineers.</p>
        </div>
      </div>
    </div>
  );
}