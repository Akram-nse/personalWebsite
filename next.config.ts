import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is a single page. Keep previously shared links working.
  async redirects() {
    return ["/portfolio", "/inspo", "/timeline", "/about"].map((source) => ({
      source,
      destination: "/",
      permanent: true,
    }));
  },
};

export default nextConfig;
