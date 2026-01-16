import AdminSidebar from "@/components/admin/Sidebar";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "DALUXE Admin",
    description: "Admin Panel",
};

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5] pl-64 font-sans">
            <AdminSidebar />
            <main className="p-8">
                {children}
            </main>
        </div>
    );
}
