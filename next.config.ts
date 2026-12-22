import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 90 is used for the Matterhorn photo; 75 is the default for everything else.
  images: { qualities: [75, 90] },
  // Hide the round "N" badge Next.js shows in the corner while developing.
  // Build and runtime errors still show.
  devIndicators: false,
};

export default nextConfig;
