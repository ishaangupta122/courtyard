import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  // A short cache, so a photo replaced under the same name shows within a minute.
  images: { qualities: [75, 90], minimumCacheTTL: 60 },
};

export default nextConfig;
