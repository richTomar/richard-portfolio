import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets phones/other devices on the same Wi-Fi test the dev server by
  // visiting the "Network" URL `next dev` prints (e.g. http://10.10.30.81:3000).
  // Without this, Next.js's dev-server cross-origin protection silently
  // blocks internal dev requests (HMR, RSC, etc.) from that origin, which
  // can leave client components un-hydrated — buttons render but don't
  // respond to taps — even though the page itself loads fine.
  allowedDevOrigins: ["10.10.30.*"],
};

export default nextConfig;
