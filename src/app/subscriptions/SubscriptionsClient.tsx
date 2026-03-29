"use client";

import { useState } from "react";
import { Plus, Calendar, CreditCard, ExternalLink, Trash2, Pencil } from "lucide-react";
import AddSubscriptionModal from "@/components/modals/AddSubscriptionModal";
import { deleteSubscription } from "./actions";
import toast from "react-hot-toast";

export default function SubscriptionsClient({
  initialData,
}: {
  initialData: any[];
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedSub, setSelectedSub] = useState<any>(null);

  const handleEdit = (sub: any) => {
    setSelectedSub(sub);
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedSub(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
        >
          <Plus size={20} />
          <span>Add Subscription</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {initialData.map((sub) => (
          <div
            key={sub.id}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 hover:border-zinc-700 transition group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-zinc-800 rounded-xl text-blue-400">
                <CreditCard size={24} />
              </div>

              <div className="flex gap-2 items-center">
                <button
                  onClick={() => handleEdit(sub)}
                  className="p-2 text-zinc-500 hover:text-blue-400 hover:bg-blue-400/10 rounded-lg transition"
                >
                  <Pencil size={18} />
                </button>
                
                <button
                  onClick={() => {
                    setSelectedId(sub.id);
                    setIsDeleteOpen(true);
                  }}
                  className="p-2 text-zinc-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition"
                >
                  <Trash2 size={18} />
                </button>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    sub.status === "ACTIVE"
                      ? "bg-emerald-500/10 text-emerald-500"
                      : "bg-zinc-800 text-zinc-500"
                  }`}
                >
                  {sub.status}
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">{sub.name}</h3>
              <p className="text-zinc-500 text-sm">{sub.category}</p>
            </div>

            <div className="mt-6 flex justify-between items-end">
              <div>
                <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
                  Price
                </p>
                <p className="text-2xl font-bold text-white">
                  ₹{sub.amount.toLocaleString()}
                  <span className="text-sm font-normal text-zinc-500 ml-1">
                    /{sub.frequency === "MONTHLY" ? "mo" : "yr"}
                  </span>
                </p>
              </div>

              <div className="text-right">
                <div className="flex items-center gap-1 text-zinc-400 text-sm mb-1 justify-end">
                  <Calendar size={14} />
                  <span>Next Bill</span>
                </div>
                <p className="text-white text-sm font-medium">
                  {new Date(sub.startDate).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                  })}
                </p>
              </div>
            </div>
          </div>
        ))}

        {initialData.length === 0 && (
          <div className="col-span-full py-20 text-center bg-zinc-900/50 border border-dashed border-zinc-800 rounded-2xl">
            <p className="text-zinc-500">No active subscriptions found.</p>
          </div>
        )}
      </div>

      {/* Delete confirmation  */}
      {isDeleteOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
          <div className="bg-zinc-900 p-6 rounded-lg">
            <p>Are you sure you want to delete this?</p>

            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setIsDeleteOpen(false)}
                className="px-3 py-1 bg-gray-700 rounded"
              >
                Cancel
              </button>

              <button
                onClick={async () => {
                  const result = await deleteSubscription(selectedId!);

                  if (!result.success) {
                    toast.error(result.error || "Something went wrong");
                  } else {
                    toast.success("Deleted");
                  }

                  setIsDeleteOpen(false);
                }}
                className="px-3 py-1 bg-red-500 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <AddSubscriptionModal
        isOpen={isModalOpen}
        onClose={handleClose}
        editData={selectedSub}
      />
    </div>
  );
}
