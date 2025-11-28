import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Allow all HTTPS domains for WordPress images
      },
      {
        protocol: 'http',
        hostname: 'localhost', // Allow local WordPress development
      },
    ],
  },
};

export default nextConfig;
