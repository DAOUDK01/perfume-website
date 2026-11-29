/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/**",
      },
    ],
    unoptimized: process.env.NODE_ENV === "development",
  },
  experimental: {
    // Limit parallel build workers. With the default (one per CPU core) the
    // workers can run out of memory on a busy machine and crash with
    // "Jest worker encountered 2 child process exceptions".
    cpus: 2,
  },
};

export default nextConfig;
