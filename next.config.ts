import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Batas default 1 MB terlalu kecil untuk upload foto (maks 4 foto x 3 MB).
    serverActions: { bodySizeLimit: "15mb" },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
