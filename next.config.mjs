/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // In development, serve photos as-is. The optimizer caches resized copies by file name,
    // so replacing a photo in public/images would keep showing the old one. Production builds
    // still resize and compress every photo.
    unoptimized: process.env.NODE_ENV === "development",
  },
};
export default nextConfig;
