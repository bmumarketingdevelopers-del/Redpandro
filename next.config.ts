import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Any PNG/JPG added later is converted to WebP automatically.
    // The mock-ups in public/images are already lossless WebP, so they are
    // served as-is (`unoptimized`): re-encoding made them larger and softer.
    formats: ["image/webp"],
  },
};

export default nextConfig;
