import "@/app/globals.css";

import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";

import { TooltipProvider } from "@/components/ui/tooltip";
import { siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-sans-mono" });

export const metadata: Metadata = {
    title: {
        default: siteConfig.title,
        template: `%s | ${siteConfig.title}`,
    },
    description: siteConfig.description,
    icons: "/favicon.ico",
};

export function generateStaticParams() {
    return routing.locales.map(locale => ({ locale }));
}

const RootLayout = async ({ children }: { children: React.ReactNode }) => {
    const locale = await getLocale();

    return (
        <html lang={locale} dir="ltr" suppressHydrationWarning>
            <body className={cn("h-full antialiased font-sans", inter.variable, interTight.variable)}>
                <NextIntlClientProvider>
                    <TooltipProvider>{children}</TooltipProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    );
};

export default RootLayout;
