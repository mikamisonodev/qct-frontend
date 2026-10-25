import { Gelasio, Inter, JetBrains_Mono } from "next/font/google";

export const fontSans = Inter({
    subsets: ["latin"],
    variable: "--font-sans",
});

export const fontSerif = Gelasio({
    subsets: ["latin"],
    variable: "--font-serif",
});

export const fontMono = JetBrains_Mono({
    subsets: ["latin"],
    variable: "--font-mono",
});
