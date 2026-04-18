import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  async redirects() {
    return [
      {
        source: "/",
        destination: "/ka",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/ka",
        headers: [{ key: "x-lang", value: "ka" }],
      },
      {
        source: "/ka/:path*",
        headers: [{ key: "x-lang", value: "ka" }],
      },
      {
        source: "/en",
        headers: [{ key: "x-lang", value: "en" }],
      },
      {
        source: "/en/:path*",
        headers: [{ key: "x-lang", value: "en" }],
      },
    ];
  },
};

export default nextConfig;
