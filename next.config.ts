import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: ["gostops.s3.amazonaws.com"], // 👈 add this
  },
};

export default nextConfig;
