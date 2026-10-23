/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
  experimental: {
    // Next 13.5's webpack cannot parse undici (pulled in by @vercel/blob); load them from node_modules at runtime instead.
    serverComponentsExternalPackages: ['@vercel/blob', 'undici'],
  },
};

module.exports = nextConfig;
