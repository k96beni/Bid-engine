/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:8000/api/:path*',
      },
      {
        source: '/healthz',
        destination: 'http://localhost:8000/healthz',
      },
    ];
  },
};

module.exports = nextConfig;
