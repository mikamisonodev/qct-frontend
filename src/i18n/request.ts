import { notFound } from "next/navigation";
import * as rootParams from "next/root-params";
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";

import { routing } from "@/i18n/routing";

export default getRequestConfig(async ({ locale }) => {
    if (!locale) {
        // If the locale is not provided, try to get it from the root params
        const paramValue = await rootParams.locale();

        // If the locale is valid, use it. Otherwise, return a 404.
        if (hasLocale(routing.locales, paramValue)) {
            locale = paramValue;
        } else {
            notFound();
        }
    }

    return { locale, messages: await import(`./messages/${locale}.json`) };
});
