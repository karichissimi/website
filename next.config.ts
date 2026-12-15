import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The new site was shared as /preview before going live.
  async redirects() {
    return [{ source: "/preview", destination: "/", permanent: false }];
  },
  // The investor deck PDF lives outside /public and is served by the API
  // route after password check — make sure it ships with the serverless bundle.
  outputFileTracingIncludes: {
    "/api/investordeck": ["./private/**/*"],
  },
};

export default nextConfig;
