import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: { bodySizeLimit: "4mb" },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "iyxtdhwlxpkqymzmjgtr.supabase.co", pathname: "/storage/v1/object/public/vacas-media/**", search: "" },
    ],
  },
};

export default nextConfig;
