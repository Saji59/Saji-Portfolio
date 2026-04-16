import type { NextConfig } from "next";

const basePath = process.env.NODE_ENV === "production" ? "/Saji-Portfolio" : "";

const nextConfig: NextConfig = {
  output: "export",  // ← Remove this line for Vercel
  // output: "export",  // Comment or remove this
  basePath,
  assetPrefix: basePath,
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;