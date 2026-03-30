/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,   // Helps catch React bugs in dev
  swcMinify: true,         // Faster JS minification
  images: {
    domains: ["images.unsplash.com"], // Add any domain where your product images are hosted
  },
};

module.exports = nextConfig;