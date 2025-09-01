import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
   images: {
    domains: ["fakestoreapi.com"], // allow optimized loading of images from API
  },
};

export default nextConfig;
