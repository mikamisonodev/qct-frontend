import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
    locales: ["vi", "en"],
    localeDetection: true,
    localePrefix: "always",
    defaultLocale: "vi",
});
