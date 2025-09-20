import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ["172.25.144.1"]
    }
  }
};

export default nextConfig;
