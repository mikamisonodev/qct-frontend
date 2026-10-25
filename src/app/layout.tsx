import "@/styles/globals.css";

import type { Metadata, Viewport } from "next";

import { fontMono, fontSans, fontSerif } from "@/config/font";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    viewportFit: "cover",
};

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
        <html suppressHydrationWarning data-scroll-behavior="smooth">
            <head>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                            if (typeof window !== 'undefined' && 'caches' in window) {
                                caches.delete('qct-pwa-cache-v1');
                            }
                        `,
                    }}
                />
            </head>
            <body className={cn(fontSans.variable, fontSerif.variable, fontMono.variable, "antialiased")}>
                {children}
            </body>
        </html>
    );
};

export default RootLayout;
