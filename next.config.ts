import type { NextConfig } from "next";
import withPlaceholder from "@plaiceholder/next";

const nextConfig: NextConfig = {
	/* config options here */
	cacheComponents: true,
	partialPrefetching: false,
	reactCompiler: true,
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "xqxyulynlgcdioxdrwec.supabase.co",
				pathname: "/storage/v1/object/public/**",
			},
			{
				protocol: "https",
				hostname: "a0.muscache.com",
				pathname: "/im/pictures/**",
			},
			{
				protocol: "https",
				hostname: "xqxyulynlgcdioxdrwec.supabase.co",
				pathname: "/storage/v1/object/sign/**",
			},
		],
	},
	experimental: {
		serverActions: {
			bodySizeLimit: "10mb",
		},
	},
	turbopack: {},
};

export default withPlaceholder(nextConfig);
