import path from 'node:path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: path.resolve(process.cwd()),
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cfhvnetfsewijoaugwwo.supabase.co' },
      { protocol: 'https', hostname: 'images.unsplash.com' }
    ]
  },
  async redirects() {
    return [
      // Rutas antiguas/externas que no existen -> ruta real equivalente
      { source: '/predicciones', destination: '/analisis', permanent: true },
      { source: '/precios', destination: '/premium', permanent: true },
      { source: '/rewards', destination: '/bonos', permanent: true },
      { source: '/asistente', destination: '/dashboard', permanent: true }
    ];
  }
};

export default nextConfig;
