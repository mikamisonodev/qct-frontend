import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
    experimental: {
        agentFeedback: true,
    },
    cacheComponents: true,
    partialPrefetching: true,
    turbopack: {
        rules: {
            "*.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css",
            },
        },
    },
    output: "standalone",
    reactCompiler: true,
    devIndicators: false,
};

const withNextIntl = createNextIntlPlugin({
    experimental: {
        createMessagesDeclaration: "./src/i18n/messages/en.json",
    },
});

export default withNextIntl(nextConfig);
