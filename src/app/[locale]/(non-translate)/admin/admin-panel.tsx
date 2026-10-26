"use client";

import {
    Activity,
    Ban,
    Check,
    ChevronLeft,
    ChevronRight,
    CircleUserRound,
    KeyRound,
    Loader2,
    Search,
    Trash,
    UserPlus,
    Users,
    X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";

type AdminUser = {
    id: string;
    name: string;
    email: string;
    image?: string | null;
    role?: string | null;
    banned?: boolean | null;
    banReason?: string | null;
    createdAt?: string | Date;
};

type UserListResponse = {
    users?: AdminUser[];
    total?: number;
};

type Feedback = { type: "success" | "error"; message: string } | null;

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL ?? "";
const pageSize = 8;

const request = async <T extends object>(path: string, init?: RequestInit): Promise<T> => {
    const response = await fetch(`${apiBaseUrl}/auth${path}`, {
        ...init,
        credentials: "include",
        headers: { "Content-Type": "application/json" },
    });
    const body = (await response.json().catch(() => null)) as { message?: string } | null;
    if (!response.ok) throw new Error(body?.message ?? "The request could not be completed.");
    return body as T;
};

const initials = (user: AdminUser) =>
    user.name
        .split(" ")
        .map(part => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

const formatDate = (date?: string | Date) =>
    date
        ? new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(date))
        : "—";

const AdminPanel = () => {
    const [users, setUsers] = useState<AdminUser[]>([]);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(0);
    const [loading, setLoading] = useState(true);
    const [actionUser, setActionUser] = useState<string | null>(null);
    const [feedback, setFeedback] = useState<Feedback>(null);
    const [showCreate, setShowCreate] = useState(false);
    const [newUser, setNewUser] = useState({ name: "", email: "", password: "", role: "user" });

    const loadUsers = useCallback(async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams({
                limit: String(pageSize),
                offset: String(page * pageSize),
                ...(search ? { searchValue: search, searchField: "email" } : {}),
            });
            const result = await request<UserListResponse>(`/admin/list-users?${params}`);
            setUsers(result.users ?? []);
            setTotal(result.total ?? 0);
        } catch (error) {
            setFeedback({ type: "error", message: error instanceof Error ? error.message : "Unable to load users." });
        } finally {
            setLoading(false);
        }
    }, [page, search]);

    useEffect(() => {
        const timer = window.setTimeout(() => void loadUsers(), 0);
        return () => window.clearTimeout(timer);
    }, [loadUsers]);

    const runAction = async (user: AdminUser, path: string, body: Record<string, string>) => {
        setActionUser(user.id);
        setFeedback(null);
        try {
            await request(path, { method: "POST", body: JSON.stringify(body) });
            setFeedback({ type: "success", message: "User updated successfully." });
            await loadUsers();
        } catch (error) {
            setFeedback({ type: "error", message: error instanceof Error ? error.message : "Action failed." });
        } finally {
            setActionUser(null);
        }
    };

    const createUser = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);
        try {
            await request("/admin/create-user", { method: "POST", body: JSON.stringify(newUser) });
            setNewUser({ name: "", email: "", password: "", role: "user" });
            setShowCreate(false);
            setFeedback({ type: "success", message: "User created successfully." });
            await loadUsers();
        } catch (error) {
            setFeedback({ type: "error", message: error instanceof Error ? error.message : "Unable to create user." });
            setLoading(false);
        }
    };

    const activeCount = useMemo(() => users.filter(user => !user.banned).length, [users]);
    const bannedCount = useMemo(() => users.filter(user => user.banned).length, [users]);
    const pageCount = Math.max(1, Math.ceil(total / pageSize));

    return (
        <main className="min-h-screen bg-muted/30 text-foreground">
            <header className="border-b bg-background">
                <div className="mx-auto flex max-w-360 items-center justify-between gap-4 px-6 py-4 lg:px-10">
                    <div className="flex items-center gap-3">
                        <SidebarTrigger />
                        <div className="hidden h-5 w-px bg-border sm:block" />
                        <div>
                            <p className="text-sm font-semibold">People & access</p>
                            <p className="hidden text-xs text-muted-foreground sm:block">
                                Access and identity operations
                            </p>
                        </div>
                    </div>
                    <Button onClick={() => setShowCreate(true)}>
                        <UserPlus data-icon="inline-start" />
                        Add user
                    </Button>
                </div>
            </header>

            <div className="mx-auto w-full max-w-360 space-y-8 px-6 py-8 lg:px-10">
                <section>
                    <div className="mb-1 flex items-center gap-2 text-sm text-muted-foreground">
                        <Activity className="size-4" />
                        Workspace overview
                    </div>
                    <h1 className="text-3xl font-semibold tracking-tight">People & access</h1>
                    <p className="mt-2 text-muted-foreground">
                        Manage users, roles, access status, and active sessions.
                    </p>
                </section>

                <section className="grid gap-4 sm:grid-cols-3">
                    <StatCard icon={<Users />} label="Total users" value={total} />
                    <StatCard icon={<CircleUserRound />} label="Active on page" value={activeCount} tone="green" />
                    <StatCard icon={<Ban />} label="Banned on page" value={bannedCount} tone="red" />
                </section>

                {feedback && (
                    <div
                        className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm ${
                            feedback.type === "error"
                                ? "border-destructive/30 bg-destructive/10 text-destructive"
                                : "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        }`}
                    >
                        <span className="flex items-center gap-2">
                            {feedback.type === "error" ? <X className="size-4" /> : <Check className="size-4" />}
                            {feedback.message}
                        </span>
                        <button aria-label="Dismiss message" onClick={() => setFeedback(null)}>
                            <X className="size-4" />
                        </button>
                    </div>
                )}

                <section className="overflow-hidden rounded-2xl border bg-background shadow-sm">
                    <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="font-semibold">Directory</h2>
                            <p className="mt-1 text-sm text-muted-foreground">Search and manage every account.</p>
                        </div>
                        <div className="relative w-full sm:max-w-xs">
                            <Search className="absolute top-2 left-2.5 size-4 text-muted-foreground" />
                            <Input
                                aria-label="Search users by email"
                                className="pl-9"
                                placeholder="Search by email..."
                                value={search}
                                onChange={event => {
                                    setPage(0);
                                    setSearch(event.target.value);
                                }}
                            />
                        </div>
                    </div>
                    <Separator />
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-190 text-sm">
                            <thead className="bg-muted/40 text-left text-xs text-muted-foreground">
                                <tr>
                                    <th className="px-5 py-3 font-medium">User</th>
                                    <th className="px-5 py-3 font-medium">Role</th>
                                    <th className="px-5 py-3 font-medium">Status</th>
                                    <th className="px-5 py-3 font-medium">Joined</th>
                                    <th className="px-5 py-3 text-right font-medium">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {loading ? (
                                    <tr>
                                        <td className="px-5 py-12 text-center text-muted-foreground" colSpan={5}>
                                            <Loader2 className="mx-auto mb-2 size-5 animate-spin" />
                                            Loading directory...
                                        </td>
                                    </tr>
                                ) : users.length === 0 ? (
                                    <tr>
                                        <td className="px-5 py-12 text-center text-muted-foreground" colSpan={5}>
                                            No users found.
                                        </td>
                                    </tr>
                                ) : (
                                    users.map(user => (
                                        <tr className="transition-colors hover:bg-muted/20" key={user.id}>
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    <Avatar>
                                                        <AvatarFallback>{initials(user)}</AvatarFallback>
                                                    </Avatar>
                                                    <div>
                                                        <p className="font-medium">{user.name}</p>
                                                        <p className="text-xs text-muted-foreground">{user.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-5 py-4">
                                                <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium capitalize">
                                                    {user.role ?? "user"}
                                                </span>
                                            </td>
                                            <td className="px-5 py-4">
                                                <span
                                                    className={`flex items-center gap-2 ${user.banned ? "text-destructive" : "text-emerald-600 dark:text-emerald-400"}`}
                                                >
                                                    <span
                                                        className={`size-2 rounded-full ${user.banned ? "bg-destructive" : "bg-emerald-500"}`}
                                                    />
                                                    {user.banned ? "Banned" : "Active"}
                                                </span>
                                            </td>
                                            <td className="px-5 py-4 text-muted-foreground">
                                                {formatDate(user.createdAt)}
                                            </td>
                                            <td className="px-5 py-4">
                                                <div className="flex justify-end gap-1">
                                                    <Button
                                                        aria-label={
                                                            user.banned ? `Unban ${user.name}` : `Ban ${user.name}`
                                                        }
                                                        disabled={actionUser === user.id}
                                                        size="icon-sm"
                                                        variant={user.banned ? "outline" : "ghost"}
                                                        onClick={() =>
                                                            void runAction(
                                                                user,
                                                                user.banned ? "/admin/unban-user" : "/admin/ban-user",
                                                                user.banned
                                                                    ? { userId: user.id }
                                                                    : {
                                                                          userId: user.id,
                                                                          banReason: "Restricted by administrator",
                                                                      },
                                                            )
                                                        }
                                                    >
                                                        {actionUser === user.id ? (
                                                            <Loader2 className="animate-spin" />
                                                        ) : (
                                                            <Ban />
                                                        )}
                                                    </Button>
                                                    <Button
                                                        aria-label={`Impersonate ${user.name}`}
                                                        disabled={actionUser === user.id}
                                                        size="icon-sm"
                                                        variant="ghost"
                                                        onClick={() =>
                                                            void runAction(user, "/admin/impersonate-user", {
                                                                userId: user.id,
                                                            })
                                                        }
                                                    >
                                                        <KeyRound />
                                                    </Button>
                                                    <Button
                                                        aria-label={`Delete ${user.name}`}
                                                        disabled={actionUser === user.id}
                                                        size="icon-sm"
                                                        variant="destructive"
                                                        onClick={() => {
                                                            if (
                                                                window.confirm(
                                                                    `Delete ${user.name}? This cannot be undone.`,
                                                                )
                                                            ) {
                                                                void runAction(user, "/admin/remove-user", {
                                                                    userId: user.id,
                                                                });
                                                            }
                                                        }}
                                                    >
                                                        <Trash />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                    <div className="flex items-center justify-between border-t px-5 py-3 text-sm text-muted-foreground">
                        <span>
                            {total === 0 ? "0" : `${page * pageSize + 1}–${Math.min((page + 1) * pageSize, total)}`} of{" "}
                            {total}
                        </span>
                        <div className="flex gap-1">
                            <Button
                                disabled={page === 0}
                                size="icon-sm"
                                variant="ghost"
                                onClick={() => setPage(current => current - 1)}
                            >
                                <ChevronLeft />
                            </Button>
                            <span className="flex min-w-16 items-center justify-center text-xs">
                                Page {page + 1} of {pageCount}
                            </span>
                            <Button
                                disabled={page + 1 >= pageCount}
                                size="icon-sm"
                                variant="ghost"
                                onClick={() => setPage(current => current + 1)}
                            >
                                <ChevronRight />
                            </Button>
                        </div>
                    </div>
                </section>
            </div>

            {showCreate && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
                    role="dialog"
                    aria-modal="true"
                >
                    <form
                        className="w-full max-w-md space-y-5 rounded-2xl border bg-background p-6 shadow-xl"
                        onSubmit={createUser}
                    >
                        <div className="flex items-start justify-between">
                            <div>
                                <h2 className="text-lg font-semibold">Create a user</h2>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Provision an account with an initial role.
                                </p>
                            </div>
                            <Button
                                aria-label="Close dialog"
                                size="icon-sm"
                                type="button"
                                variant="ghost"
                                onClick={() => setShowCreate(false)}
                            >
                                <X />
                            </Button>
                        </div>
                        <div className="space-y-3">
                            {(["name", "email", "password"] as const).map(field => (
                                <Input
                                    key={field}
                                    required
                                    type={field === "password" ? "password" : field === "email" ? "email" : "text"}
                                    placeholder={field[0].toUpperCase() + field.slice(1)}
                                    value={newUser[field]}
                                    onChange={event =>
                                        setNewUser(current => ({ ...current, [field]: event.target.value }))
                                    }
                                />
                            ))}
                            <select
                                aria-label="Role"
                                className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-sm"
                                value={newUser.role}
                                onChange={event => setNewUser(current => ({ ...current, role: event.target.value }))}
                            >
                                <option value="user">User</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                        <div className="flex justify-end gap-2">
                            <Button type="button" variant="outline" onClick={() => setShowCreate(false)}>
                                Cancel
                            </Button>
                            <Button disabled={loading} type="submit">
                                {loading && <Loader2 className="animate-spin" />} Create user
                            </Button>
                        </div>
                    </form>
                </div>
            )}
        </main>
    );
};

const StatCard = ({
    icon,
    label,
    value,
    tone = "blue",
}: {
    icon: React.ReactNode;
    label: string;
    value: number;
    tone?: "blue" | "green" | "red";
}) => (
    <div className="rounded-2xl border bg-background p-5 shadow-sm">
        <div
            className={`mb-5 flex size-9 items-center justify-center rounded-lg ${tone === "red" ? "bg-destructive/10 text-destructive" : tone === "green" ? "bg-emerald-500/10 text-emerald-600" : "bg-primary/10 text-primary"}`}
        >
            {icon}
        </div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-1 text-2xl font-semibold">{value}</p>
    </div>
);

export default AdminPanel;
