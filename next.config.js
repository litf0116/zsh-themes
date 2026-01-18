/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
        pathname: '/ohmyzsh/ohmyzsh/**',
      },
    ],
  },
}

module.exports = nextConfig
