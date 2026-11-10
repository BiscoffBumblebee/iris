import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Note: the scaffold enabled the experimental `cacheComponents` and
  // `partialPrefetching`. They caused runtime prefetch-validation errors on
  // dynamic client routes (e.g. /reflect) and we don't need them for Iris, so
  // they're left off for standard, predictable Next.js behaviour.
};

export default nextConfig;
