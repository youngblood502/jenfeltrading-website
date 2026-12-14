/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Photos are local files in public/images, so Next resizes and compresses them per device.
  images: { formats: ["image/avif", "image/webp"] },
};
export default nextConfig;
