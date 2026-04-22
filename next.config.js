/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Hosts permitidos para imágenes remotas (thumbnails de YouTube).
    // Añade aquí cualquier otro host si incorporas imágenes externas.
    remotePatterns: [
      { protocol: "https", hostname: "img.youtube.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
  },
};

module.exports = nextConfig;
