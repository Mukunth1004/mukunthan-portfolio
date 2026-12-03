/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  reactStrictMode: true,
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
