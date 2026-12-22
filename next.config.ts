import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 80 is used for the two Matterhorn photos; 75 is the default for everything else.
  images: {
    qualities: [75, 80],
    // The defaults plus 2560 and 2880, so a full-width photo on a 2x laptop
    // screen loads (and decodes) at the size it needs instead of jumping to 3840.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560, 2880, 3840],
  },
  // Hide the round "N" badge Next.js shows in the corner while developing.
  // Build and runtime errors still show.
  devIndicators: false,
};

export default nextConfig;
