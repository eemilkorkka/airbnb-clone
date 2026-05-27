import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'xqxyulynlgcdioxdrwec.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ]
  },
  experimental: {
    viewTransition: true,
    serverActions: {
      bodySizeLimit: "5mb"
    }
  },
};

export default nextConfig;
