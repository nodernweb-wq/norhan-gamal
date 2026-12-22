/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    // Serve images as-is (no Vercel Image Optimization => no transformations quota).
    unoptimized: true,
  },
};
export default nextConfig;
