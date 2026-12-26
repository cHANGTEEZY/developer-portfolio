/** @type {import('next').NextConfig} */
const nextConfig = {
  htmlLimitedBots: /.*/,
  reactStrictMode: false,
  experimental: {
    agentUpgrade: "security",
  },
  async headers() {
    return [
      {
        // Model files are versioned in their filename, so they can be cached forever.
        source: "/models/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ]
  },
}

export default nextConfig
