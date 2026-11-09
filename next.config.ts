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
    allowedDevOrigins: ["*.misonomika.dev"],
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
