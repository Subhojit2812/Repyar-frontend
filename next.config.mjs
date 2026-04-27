/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NEXT_DIST_DIR ?? ".site-build",
  typedRoutes: true
};

export default nextConfig;
