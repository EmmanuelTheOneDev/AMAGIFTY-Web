import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      { source: "/portfolio/ofm-tradefare-highlights", destination: "/portfolio/ofm-trade-fair-highlights", permanent: true },
      { source: "/portfolio/ofm-tradefare-bts", destination: "/portfolio/ofm-trade-fair-bts", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
