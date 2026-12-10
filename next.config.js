const nextConfig = {
  // Self-contained server in .next/standalone (server.js + only the node_modules
  // it needs). `npm run build:iis` packages it for IIS; see deploy/iis/README.md.
  output: 'standalone',
  // Don't advertise the framework in response headers.
  poweredByHeader: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
}

module.exports = nextConfig
