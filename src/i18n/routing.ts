import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
    locales: ["vi", "en", "ja", "ko", "zh-CN"],
    localeDetection: true,
    localePrefix: "always",
    defaultLocale: "vi",
});
