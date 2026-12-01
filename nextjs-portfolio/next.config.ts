import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" },
    ],
  },
  async redirects() {
    return [
      {
        source: "/client/home",
        destination: "/",
        permanent: false,
      },
      {
        source: "/client/about",
        destination: "/about",
        permanent: false,
      },
      {
        source: "/client/projects",
        destination: "/projects",
        permanent: false,
      },
      {
        source: "/client/contact",
        destination: "/contact",
        permanent: false,
      },
      {
        source: "/client/mylogin",
        destination: "/admin/login",
        permanent: false,
      },
      {
        source: "/login",
        destination: "/admin/login",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
