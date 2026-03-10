/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['m.media-amazon.com', 'images-na.ssl-images-amazon.com'], 
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value:[
              "frame-ancestors 'none'",
              "form-action 'self'",
              "base-Uri 'self'",
              "object-src 'none'"           
            ].join('; ')
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'          
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
