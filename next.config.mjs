import path from "path";

import { fileURLToPath } from "url";

// Resolve project root so Turbopack ignores parent lockfiles outside this repo
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Insights is a static export served from /insights/ with trailing slashes.
  // Keep those URLs intact, and still canonicalise every other path.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      {
        source: "/:path((?!insights(?:/|$)).+)/",
        destination: "/:path",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      afterFiles: [
        {
          source: "/insights",
          destination: "/insights/index.html",
        },
        {
          source: "/insights/",
          destination: "/insights/index.html",
        },
        {
          source: "/insights/:slug",
          destination: "/insights/:slug/index.html",
        },
        {
          source: "/insights/:slug/",
          destination: "/insights/:slug/index.html",
        },
      ],
    };
  },
  turbopack: {
    root: projectRoot,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "wordpress-1302520-5885348.cloudwaysapps.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
