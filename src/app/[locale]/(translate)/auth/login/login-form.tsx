"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, KeyRound, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Link, useRouter } from "@/i18n/navigation";
import { auth } from "@/lib/auth";

export function LoginForm() {
    const t = useTranslations("auth.login");
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const schema = z.object({
        email: z.email(t("emailInvalid")),
        password: z.string().min(1, t("passwordRequired")),
    });
    type FormValues = z.infer<typeof schema>;

    const {
        clearErrors,
        formState: { errors },
        handleSubmit,
        register,
        setError,
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: { email: "", password: "" },
    });

    const onSubmit = handleSubmit(async ({ email, password }) => {
        setIsSubmitting(true);
        clearErrors("root");

        try {
            const { error } = await auth.signIn.email({ email, password });

            if (error) {
                setError("root", { message: t("invalidCredentials") });
                return;
            }

            router.replace("/");
        } catch {
            setError("root", { message: t("unexpectedError") });
        } finally {
            setIsSubmitting(false);
        }
    });

    return (
        <main className="flex min-h-screen items-center justify-center bg-transparent px-4 py-10 text-slate-950 sm:px-6">
            <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-[0_28px_90px_-42px_rgba(15,23,42,0.35)] lg:min-h-160 lg:grid-cols-[1fr_0.92fr]">
                <section className="relative hidden flex-col justify-between overflow-hidden bg-[#142b4a] p-12 text-white lg:flex">
                    <div className="absolute -right-28 -top-24 size-96 rounded-full border border-white/10" />
                    <div className="absolute -right-12 -top-8 size-64 rounded-full border border-white/10" />
                    <div className="absolute -bottom-36 -left-24 size-96 rounded-full bg-cyan-300/10 blur-3xl" />

                    <div className="relative flex items-center gap-3">
                        <div className="flex size-11 items-center justify-center rounded-2xl bg-cyan-300 text-[#142b4a]">
                            <KeyRound className="size-5" aria-hidden="true" />
                        </div>
                        <span className="text-lg font-semibold tracking-wide">QCT</span>
                    </div>

                    <div className="relative max-w-sm">
                        <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-cyan-200">{t("eyebrow")}</p>
                        <h1 className="text-4xl leading-tight font-semibold tracking-tight">{t("headline")}</h1>
                        <p className="mt-5 text-base leading-7 text-slate-300">{t("description")}</p>
                        <div className="mt-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                            <ShieldCheck className="size-5 shrink-0 text-cyan-200" aria-hidden="true" />
                            <p className="text-sm leading-6 text-slate-200">{t("securityNote")}</p>
                        </div>
                    </div>

                    <p className="relative text-xs text-slate-400">{t("footer")}</p>
                </section>

                <section className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-14">
                    <div className="w-full max-w-md">
                        <div className="mb-10 lg:hidden">
                            <div className="mb-8 flex size-11 items-center justify-center rounded-2xl bg-[#142b4a] text-cyan-200">
                                <KeyRound className="size-5" aria-hidden="true" />
                            </div>
                            <p className="mb-2 text-xs font-bold tracking-[0.2em] text-slate-500">QCT</p>
                        </div>

                        <div className="mb-8">
                            <p className="mb-3 text-sm font-semibold text-[#287e91]">{t("welcome")}</p>
                            <h2 className="text-3xl font-semibold tracking-tight">{t("title")}</h2>
                            <p className="mt-2 text-sm leading-6 text-slate-500">{t("subtitle")}</p>
                        </div>

                        <form className="flex flex-col gap-5" onSubmit={onSubmit} noValidate>
                            <FieldGroup className="gap-5">
                                <Field data-invalid={Boolean(errors.email)}>
                                    <FieldLabel htmlFor="email" className="text-slate-700">
                                        {t("emailLabel")}
                                    </FieldLabel>
                                    <div className="relative">
                                        <Mail
                                            className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-slate-400"
                                            aria-hidden="true"
                                        />
                                        <Input
                                            id="email"
                                            type="email"
                                            autoComplete="email"
                                            placeholder={t("emailPlaceholder")}
                                            aria-invalid={Boolean(errors.email)}
                                            aria-describedby={errors.email ? "email-error" : undefined}
                                            className="h-12 rounded-xl border-slate-200 bg-white pr-4 pl-11 text-sm placeholder:text-slate-400 focus-visible:border-[#287e91] focus-visible:ring-4 focus-visible:ring-[#287e91]/10 aria-invalid:border-red-400"
                                            {...register("email")}
                                        />
                                    </div>
                                    <FieldError id="email-error" errors={[errors.email]} className="text-xs" />
                                </Field>

                                <Field data-invalid={Boolean(errors.password)}>
                                    <div className="flex items-center justify-between">
                                        <FieldLabel htmlFor="password" className="text-slate-700">
                                            {t("passwordLabel")}
                                        </FieldLabel>
                                        <Link
                                            href="/auth/forgot-password"
                                            className="text-xs font-semibold text-[#287e91] hover:text-[#1d6575]"
                                        >
                                            {t("forgotPassword")}
                                        </Link>
                                    </div>
                                    <div className="relative">
                                        <LockKeyhole
                                            className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-slate-400"
                                            aria-hidden="true"
                                        />
                                        <Input
                                            id="password"
                                            type="password"
                                            autoComplete="current-password"
                                            placeholder={t("passwordPlaceholder")}
                                            aria-invalid={Boolean(errors.password)}
                                            aria-describedby={errors.password ? "password-error" : undefined}
                                            className="h-12 rounded-xl border-slate-200 bg-white pr-4 pl-11 text-sm placeholder:text-slate-400 focus-visible:border-[#287e91] focus-visible:ring-4 focus-visible:ring-[#287e91]/10 aria-invalid:border-red-400"
                                            {...register("password")}
                                        />
                                    </div>
                                    <FieldError id="password-error" errors={[errors.password]} className="text-xs" />
                                </Field>
                            </FieldGroup>

                            {errors.root && (
                                <FieldError className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                                    {errors.root.message}
                                </FieldError>
                            )}

                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="group h-12 w-full rounded-xl bg-[#142b4a] px-5 text-sm font-semibold text-white hover:bg-[#1d3c62] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287e91] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isSubmitting ? t("submitting") : t("submit")}
                                {!isSubmitting && (
                                    <ArrowRight
                                        className="size-4 transition-transform group-hover:translate-x-1"
                                        aria-hidden="true"
                                    />
                                )}
                            </Button>
                        </form>

                        <p className="mt-8 text-center text-sm text-slate-500">
                            {t("noAccount")}{" "}
                            <Link href="/auth/register" className="font-semibold text-[#287e91] hover:text-[#1d6575]">
                                {t("createAccount")}
                            </Link>
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}
