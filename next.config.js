/** 
 * Configuration de Next.js
 * @type {import('next').NextConfig}
 */
const nextConfig = {
    // Options expérimentales
    experimental: {
      appDir: true,
    },
    
    // Configuration des domaines autorisés pour les images
    images: {
      domains: [
        "avatars.githubusercontent.com",
        "lh3.googleusercontent.com",
        "res.cloudinary.com"
      ]
    }
  };
  
  // Exportation de la configuration
  module.exports = nextConfig;
  