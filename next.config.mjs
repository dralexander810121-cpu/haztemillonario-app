/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cfhvnetfsewijoaugwwo.supabase.co' }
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
