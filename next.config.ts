import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // R3F ships untranspiled ESM add-ons in the three.js ecosystem; Next must
  // transpile `three` (works under Turbopack, the Next 16 default builder).
  transpilePackages: ["three"],
};

export default nextConfig;
