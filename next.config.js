/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "encrypted-tbn0.gstatic.com" },
      { protocol: "https", hostname: "plantorbit.com" },
      { protocol: "https", hostname: "growfully.com" },
      { protocol: "https", hostname: "www.rareroots.com" },
      { protocol: "https", hostname: "plantsguru.com" },
      { protocol: "https", hostname: "budsnblush.com" },
      { protocol: "https", hostname: "m.media-amazon.com" },
      { protocol: "https", hostname: "www.ugaoo.com" },
    ],
  },
};

module.exports = nextConfig;