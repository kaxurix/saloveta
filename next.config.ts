import type { NextConfig } from "next";
export default {
  devIndicators: false,
  images: {
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
} satisfies NextConfig;
