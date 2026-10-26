import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

import AdminSidebar from "./admin-sidebar";

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <SidebarProvider>
            <AdminSidebar />
            <SidebarInset className="min-h-screen bg-muted/30">{children}</SidebarInset>
        </SidebarProvider>
    );
};

export default AdminLayout;
