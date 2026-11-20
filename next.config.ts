import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep old .html links (bookmarks, search results) working.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:page.html", destination: "/:page", permanent: true },
    ];
  },
};

export default nextConfig;
