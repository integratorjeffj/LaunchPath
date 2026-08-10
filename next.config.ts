import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  output: "export",
  trailingSlash: true,
  basePath: isGitHubPages ? "/LaunchPath" : "",
  assetPrefix: isGitHubPages ? "/LaunchPath/" : undefined,
};

export default nextConfig;
