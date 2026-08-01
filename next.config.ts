import type { NextConfig } from "next";
import withPlaceholder from "@plaiceholder/next";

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
      {
        protocol: 'https',
        hostname: 'a0.muscache.com',
        pathname: '/im/pictures/airbnb-platform-assets/**',
      },
      {
        protocol: "https",
        hostname: "xqxyulynlgcdioxdrwec.supabase.co",
        pathname: "/storage/v1/object/sign/**",
      },
    ]
  },
  experimental: {
    viewTransition: true,
    serverActions: {
      bodySizeLimit: "10mb"
    },
  },
  turbopack: {}
};

export default withPlaceholder(nextConfig);
