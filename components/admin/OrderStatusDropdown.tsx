"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function OrderStatusDropdown({ orderId, currentStatus }: { orderId: string, currentStatus: string }) {
    const [status, setStatus] = useState(currentStatus);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleUpdate = async (newStatus: string) => {
        setLoading(true);
        setStatus(newStatus);
        try {
            await fetch(`/api/admin/orders/${orderId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: newStatus }),
            });
            router.refresh();
        } catch (error) {
            console.error(error);
            alert("Failed to update status");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center gap-3">
            {loading && <Loader2 className="w-4 h-4 animate-spin text-[#D4AF37]" />}
            <select
                value={status}
                onChange={(e) => handleUpdate(e.target.value)}
                disabled={loading}
                className="bg-[#111] border border-[#333] text-[#ddd] text-sm rounded-lg p-2 focus:border-[#D4AF37] focus:outline-none"
            >
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
            </select>
        </div>
    );
}
