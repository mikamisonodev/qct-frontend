"use client";

import { ArrowLeft, Eye, EyeOff, LockKeyhole, ShieldCheck } from "lucide-react";
import { useState } from "react";

import { Link, useRouter } from "@/i18n/navigation";

export default function AdminLoginPage() {
    const router = useRouter();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        // DEMO UI: chưa xác thực tài khoản với backend.
        router.push("/admin");
    };

    return (
        <main
            className="relative flex min-h-dvh items-center justify-center
            overflow-hidden bg-slate-50 px-4 py-8"
        >
            <div
                className="pointer-events-none absolute -right-20 -top-20
                size-64 rounded-full bg-emerald-200/40 blur-3xl"
            />
            <div
                className="pointer-events-none absolute -bottom-24 -left-20
                size-72 rounded-full bg-teal-200/40 blur-3xl"
            />

            <section
                className="relative w-full max-w-md rounded-3xl
                border border-slate-200 bg-white p-5 shadow-xl
                shadow-slate-200/60 sm:p-8"
            >
                <Link
                    href="/"
                    className="mb-6 inline-flex min-h-10 items-center gap-2
                        rounded-lg px-2 text-sm font-medium text-slate-600
                        hover:bg-slate-100 hover:text-slate-900"
                >
                    <ArrowLeft className="size-4" />
                    Về trang User
                </Link>

                <div className="mb-6 flex flex-col items-center text-center">
                    <div
                        className="mb-4 flex size-16 items-center
                        justify-center rounded-2xl bg-emerald-600 text-white
                        shadow-lg shadow-emerald-600/20"
                    >
                        <ShieldCheck className="size-8" />
                    </div>

                    <p
                        className="text-xs font-bold uppercase tracking-[0.2em]
                        text-emerald-700"
                    >
                        Admin Portal
                    </p>

                    <h1
                        className="mt-2 text-2xl font-bold tracking-tight
                        text-slate-900 sm:text-3xl"
                    >
                        Đăng nhập quản trị
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                        Đăng nhập để tiếp tục đến hệ thống quản trị Bà Đen Smart Guide.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label
                            htmlFor="username"
                            className="mb-2 block text-sm font-semibold
                                text-slate-700"
                        >
                            Tên đăng nhập
                        </label>

                        <input
                            id="username"
                            name="username"
                            type="text"
                            autoComplete="username"
                            required
                            value={username}
                            onChange={event => setUsername(event.target.value)}
                            placeholder="Nhập tên đăng nhập"
                            className="min-h-12 w-full rounded-xl border
                                border-slate-300 bg-white px-4 text-base
                                text-slate-900 outline-none transition
                                placeholder:text-slate-400
                                focus:border-emerald-600
                                focus:ring-4 focus:ring-emerald-600/10"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="mb-2 block text-sm font-semibold
                                text-slate-700"
                        >
                            Mật khẩu
                        </label>

                        <div className="relative">
                            <input
                                id="password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                                autoComplete="current-password"
                                required
                                value={password}
                                onChange={event => setPassword(event.target.value)}
                                placeholder="Nhập mật khẩu"
                                className="min-h-12 w-full rounded-xl border
                                    border-slate-300 bg-white px-4 pr-12
                                    text-base text-slate-900 outline-none
                                    transition placeholder:text-slate-400
                                    focus:border-emerald-600
                                    focus:ring-4 focus:ring-emerald-600/10"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(visible => !visible)}
                                aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                                className="absolute inset-y-0 right-0
                                    flex w-12 items-center justify-center
                                    text-slate-500 hover:text-slate-800"
                            >
                                {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="flex min-h-12 w-full items-center
                            justify-center gap-2 rounded-xl bg-emerald-600
                            px-4 py-3 font-semibold text-white shadow-sm
                            transition hover:bg-emerald-700
                            focus-visible:outline-none
                            focus-visible:ring-4
                            focus-visible:ring-emerald-600/20
                            active:scale-[0.99]"
                    >
                        <LockKeyhole className="size-4" />
                        Đăng nhập
                    </button>
                </form>

                <p
                    className="mt-5 rounded-xl bg-amber-50 p-3 text-xs
                    leading-5 text-amber-800"
                >
                    Bản demo giao diện: hiện tại chỉ cần điền hai trường để tiếp tục. Chưa có xác thực tài khoản thật.
                </p>

                <p className="mt-6 text-center text-xs text-slate-400">Bà Đen Smart Guide · Admin Portal</p>
            </section>
        </main>
    );
}
