import json from "./package.json" with { type: "json" };

const nextConfig = {
  env: {
    VERSION: json.version,
  },
  cacheComponents: true,
  partialPrefetching: false,
  cacheLife: {
    ttl: {
      stale: +process.env.CACHE_TTL || 1800,
      revalidate: +process.env.CACHE_TTL || 1800,
      expire: 7 * 86400,
    },
    sitemap: { stale: 43200, revalidate: 43200, expire: 43200 },
  },
};

export default nextConfig;
