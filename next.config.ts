import type { NextConfig } from "next";

const config: NextConfig = {
  allowedDevOrigins: ["portfolio.test"],
  async redirects() {
    return [{ source: "/", destination: "/pt", permanent: false }];
  },
};

export default config;
