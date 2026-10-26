"use client";

import { MapPin, ShieldCheck, User, Users } from "lucide-react";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarSeparator,
} from "@/components/ui/sidebar";
import { Link, usePathname } from "@/i18n/navigation";

const workspaceItems = [
    { label: "People & access", icon: Users, href: "/admin/user-management" },
    { label: "Manage Owner Registration", icon: User, href: "/admin/owner-registration" },
    { label: "Manage POIs Submission", icon: MapPin, href: "/admin/poi-submission" },
] as const;

const AdminSidebar = () => {
    const pathname = usePathname();

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <div className="flex items-center gap-3 px-2 py-2">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <ShieldCheck className="size-4" />
                    </div>
                    <div className="min-w-0 group-data-[collapsible=icon]:hidden">
                        <p className="truncate text-sm font-semibold">Control center</p>
                        <p className="truncate text-xs text-sidebar-foreground/60">Workspace operations</p>
                    </div>
                </div>
            </SidebarHeader>
            <SidebarSeparator />
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Workspace</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {workspaceItems.map(item => (
                                <SidebarMenuItem key={item.href}>
                                    <SidebarMenuButton
                                        isActive={pathname === item.href || pathname.endsWith(item.href)}
                                        render={<Link href={item.href} />}
                                        tooltip={item.label}
                                    >
                                        <item.icon />
                                        <span>{item.label}</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>
                <div className="rounded-lg bg-sidebar-accent p-3 text-xs group-data-[collapsible=icon]:hidden">
                    <p className="font-medium">Administrator workspace</p>
                    <p className="mt-1 text-sidebar-foreground/60">Manage access securely.</p>
                </div>
            </SidebarFooter>
        </Sidebar>
    );
};

export default AdminSidebar;
