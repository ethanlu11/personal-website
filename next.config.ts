import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 90 is used for the Matterhorn photo; 75 is the default for everything else.
  images: { qualities: [75, 90] },
};

export default nextConfig;
