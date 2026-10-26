"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Mail } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Link } from "@/i18n/navigation";
import { auth } from "@/lib/auth";

export function ForgotPasswordForm() {
    const t = useTranslations("auth.forgotPassword");
    const locale = useLocale();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSent, setIsSent] = useState(false);

    const schema = z.object({ email: z.email(t("emailInvalid")) });
    type FormValues = z.infer<typeof schema>;

    const {
        clearErrors,
        formState: { errors },
        handleSubmit,
        register,
        setError,
    } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { email: "" } });

    const onSubmit = handleSubmit(async ({ email }) => {
        setIsSubmitting(true);
        clearErrors("root");

        try {
            const redirectTo = new URL(`/${locale}/auth/reset-password`, window.location.origin).toString();
            const { error } = await auth.requestPasswordReset({ email, redirectTo });

            if (error) {
                setError("root", { message: t("requestError") });
                return;
            }

            setIsSent(true);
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

                {isSent ? (
                    <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-800" role="status">
                        {t("sentMessage")}
                    </p>
                ) : (
                    <form className="flex flex-col gap-5" onSubmit={onSubmit} noValidate>
                        <FieldGroup>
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
