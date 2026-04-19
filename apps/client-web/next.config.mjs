/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ["@openroute/api-client", "@openroute/config", "@openroute/types", "@openroute/ui", "@openroute/utils"],
  images: {
    formats: ["image/avif", "image/webp"]
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "@openroute/ui"]
  }
};

export default nextConfig;
