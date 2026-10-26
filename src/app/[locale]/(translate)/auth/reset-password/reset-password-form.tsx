"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { useTranslations } from "next-intl";
import { startTransition, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Link } from "@/i18n/navigation";
import { auth } from "@/lib/auth";

export function ResetPasswordForm() {
    const t = useTranslations("auth.resetPassword");
    const [token, setToken] = useState<string | null>(null);
    const [isTokenReady, setIsTokenReady] = useState(false);
    const [isTokenInvalid, setIsTokenInvalid] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isComplete, setIsComplete] = useState(false);

    const schema = z
        .object({
            password: z.string().min(8, t("passwordTooShort")),
            confirmPassword: z.string().min(1, t("confirmPasswordRequired")),
        })
        .refine(values => values.password === values.confirmPassword, {
            path: ["confirmPassword"],
            message: t("passwordMismatch"),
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
        defaultValues: { password: "", confirmPassword: "" },
    });

    useEffect(() => {
        startTransition(() => {
            const searchParams = new URLSearchParams(window.location.search);
            const resetToken = searchParams.get("token");

            setToken(resetToken);
            setIsTokenInvalid(Boolean(searchParams.get("error")) || !resetToken);
            setIsTokenReady(true);
        });
    }, []);

    const onSubmit = handleSubmit(async ({ password }) => {
        if (!token) {
            setIsTokenInvalid(true);
            return;
        }

        setIsSubmitting(true);
        clearErrors("root");

        try {
            const { error } = await auth.resetPassword({ newPassword: password, token });

            if (error) {
                setError("root", { message: t("resetError") });
                return;
            }

            setIsComplete(true);
        } catch {
            setError("root", { message: t("unexpectedError") });
        } finally {
            setIsSubmitting(false);
        }
    });

    return (
        <main className="flex min-h-screen items-center justify-center bg-transparent px-4 py-10 text-slate-950 sm:px-6">
            <section className="w-full max-w-md rounded-[2rem] bg-white px-6 py-9 shadow-[0_28px_90px_-42px_rgba(15,23,42,0.45)] sm:px-10 sm:py-11">
                <div className="mb-8">
                    <p className="mb-3 text-sm font-semibold text-[#287e91]">{t("eyebrow")}</p>
                    <h1 className="text-3xl font-semibold tracking-tight">{t("title")}</h1>
                    <p className="mt-2 text-sm leading-6 text-slate-500">{t("subtitle")}</p>
                </div>

                {isComplete ? (
                    <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-800" role="status">
                        {t("successMessage")}
                    </p>
                ) : !isTokenReady ? (
                    <p className="text-sm text-slate-500" role="status">
                        {t("loading")}
                    </p>
                ) : isTokenInvalid ? (
                    <div className="flex flex-col gap-4">
                        <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-800" role="alert">
                            {t("invalidLink")}
                        </p>
                        <Link
                            href="/auth/forgot-password"
                            className="font-semibold text-[#287e91] hover:text-[#1d6575]"
                        >
                            {t("requestNewLink")}
                        </Link>
                    </div>
                ) : (
                    <form className="flex flex-col gap-5" onSubmit={onSubmit} noValidate>
                        <FieldGroup className="gap-5">
                            <Field data-invalid={Boolean(errors.password)}>
                                <FieldLabel htmlFor="password" className="text-slate-700">
                                    {t("passwordLabel")}
                                </FieldLabel>
                                <div className="relative">
                                    <LockKeyhole
                                        className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-slate-400"
                                        aria-hidden="true"
                                    />
                                    <Input
                                        id="password"
                                        type="password"
                                        autoComplete="new-password"
                                        placeholder={t("passwordPlaceholder")}
                                        aria-invalid={Boolean(errors.password)}
                                        aria-describedby={errors.password ? "password-error" : undefined}
                                        className="h-12 rounded-xl border-slate-200 bg-white pr-4 pl-11 text-sm placeholder:text-slate-400 focus-visible:border-[#287e91] focus-visible:ring-4 focus-visible:ring-[#287e91]/10 aria-invalid:border-red-400"
                                        {...register("password")}
                                    />
                                </div>
                                <FieldError id="password-error" errors={[errors.password]} className="text-xs" />
                            </Field>

                            <Field data-invalid={Boolean(errors.confirmPassword)}>
                                <FieldLabel htmlFor="confirm-password" className="text-slate-700">
                                    {t("confirmPasswordLabel")}
                                </FieldLabel>
                                <Input
                                    id="confirm-password"
                                    type="password"
                                    autoComplete="new-password"
                                    placeholder={t("confirmPasswordPlaceholder")}
                                    aria-invalid={Boolean(errors.confirmPassword)}
                                    aria-describedby={errors.confirmPassword ? "confirm-password-error" : undefined}
                                    className="h-12 rounded-xl border-slate-200 bg-white px-3 text-sm placeholder:text-slate-400 focus-visible:border-[#287e91] focus-visible:ring-4 focus-visible:ring-[#287e91]/10 aria-invalid:border-red-400"
                                    {...register("confirmPassword")}
                                />
                                <FieldError
                                    id="confirm-password-error"
                                    errors={[errors.confirmPassword]}
                                    className="text-xs"
                                />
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
                            className="h-12 w-full rounded-xl bg-[#142b4a] px-5 text-sm font-semibold text-white hover:bg-[#1d3c62] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287e91] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting ? t("submitting") : t("submit")}
                        </Button>
                    </form>
                )}

                <Link
                    href="/auth/login"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#287e91] hover:text-[#1d6575]"
                >
                    <ArrowLeft className="size-4" aria-hidden="true" />
                    {t("backToLogin")}
                </Link>
            </section>
        </main>
    );
}
