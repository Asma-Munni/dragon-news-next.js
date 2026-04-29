
const nextConfig = {
  /* config options here */
 
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: "/**",
      },
       {
        protocol: 'https',
        hostname: 'i.ibb.co',
        port: '',
        pathname: "/**",
      },

      {
        protocol: 'https',
        hostname: '**', // allow all HTTPS domains
      },
      {
        protocol: 'http',
        hostname: '**', // allow all HTTP domains
      },
    ],
  },

 
};
export default nextConfig;


