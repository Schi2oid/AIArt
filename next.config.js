/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cloudflare Pages hosts the exhibition as a static site.
  ...(process.env.NEXT_STATIC_EXPORT === '1'
    ? { output: 'export', images: { unoptimized: true } }
    : {}),
  transpilePackages: ['@react-three/fiber', '@react-three/drei', 'three'],
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  // Next 16.5 / React 19.3 expose ViewTransition without an experimental flag.
};

module.exports = nextConfig;
