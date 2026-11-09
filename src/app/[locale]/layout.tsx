import "@/styles/globals.css";

import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";

import QueryProvider from "@/components/providers/query-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { inter } from "@/configs/fonts";
import { siteConfig } from "@/configs/site";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
    title: {
        default: siteConfig.title,
        template: `%s - ${siteConfig.title}`,
    },
};

export function generateStaticParams() {
    return routing.locales.map(locale => ({ locale }));
}

const RootLayout = async ({ children }: LayoutProps<"/[locale]">) => {
    const locale = await getLocale();

    return (
        <html lang={locale} dir="ltr" suppressHydrationWarning>
            <body className={cn("h-full antialiased font-sans", inter.variable)}>
                <NextIntlClientProvider>
                    <QueryProvider>
                        <TooltipProvider>{children}</TooltipProvider>
                    </QueryProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    );
};

export default RootLayout;
