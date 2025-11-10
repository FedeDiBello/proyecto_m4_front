import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      "m.media-amazon.com",       // productos de Amazon
      "images.unsplash.com",      // imágenes de Unsplash
      "i.imgur.com",              // imágenes de Imgur
      "www.compu-santafe.com.ar", // productos de Compu-Santafe
      "http2.mlstatic.com"        // opcional: imágenes de MercadoLibre
    ],
  },
};

export default nextConfig;
