import "@/styles/globals.css";

import type { Metadata } from "next";

import { fontMono, fontSans, fontSerif } from "@/config/font";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";

export const metadata: Metadata = {
    title: {
        default: siteConfig.defaultTitle,
        template: `%s - ${siteConfig.name}`,
    },
    description: siteConfig.description,
    icons: "/favicon.ico",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <html suppressHydrationWarning data-scroll-behavior="smooth" lang="vi" dir="ltr">
            <body className={cn(fontSans.variable, fontSerif.variable, fontMono.variable, "antialiased")}>
                <TooltipProvider>{children}</TooltipProvider>
            </body>
        </html>
    );
};

export default RootLayout;
