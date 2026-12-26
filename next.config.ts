import type { NextConfig } from "next";

/**
 * The public site is a single page. Every retired marketing URL — including
 * aliases from earlier restructures — redirects to the closest section so
 * existing links and indexed pages keep their value. `permanent: true`
 * emits a 308, which carries the same ranking signal as a 301.
 *
 * `/hiring` matches exactly and does not capture `/hiring/verify`, which
 * remains live.
 */
const retiredRoutes: { source: string; destination: string }[] = [
  { source: "/solutions", destination: "/#solution" },
  { source: "/services", destination: "/#work" },
  { source: "/industries", destination: "/#work" },
  { source: "/case-studies", destination: "/" },
  { source: "/process", destination: "/#process" },
  { source: "/architecture", destination: "/#process" },
  { source: "/packages", destination: "/#pricing" },
  { source: "/company", destination: "/" },
  { source: "/vision", destination: "/" },
  { source: "/careers", destination: "/" },
  { source: "/hiring", destination: "/" },
  { source: "/insights", destination: "/" },
  { source: "/contact", destination: "/#contact" },
  { source: "/audit", destination: "/#contact" },
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.asenra.in" }],
        destination: "https://asenra.in/:path*",
        permanent: true,
      },
      ...retiredRoutes.map((route) => ({ ...route, permanent: true })),
    ];
  },
};

export default nextConfig;
