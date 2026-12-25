/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    CLIENT_URL: process.env.CLIENT_URL,
    GA_TRACKING_ID: process.env.GA_TRACKING_ID,
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'lh6.googleusercontent.com' },
      { protocol: 'https', hostname: 'images.prismic.io' },
      { protocol: 'https', hostname: 'bonheursurseine.cdn.prismic.io' },
      { protocol: 'https', hostname: 'i.ytimg.com' },
      { protocol: 'https', hostname: 's2.wklcdn.com' },
      { protocol: 'https', hostname: 's0.wklcdn.com' },
      { protocol: 'https', hostname: 'avatars.githubusercontent.com' },
    ],
  },
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  reactStrictMode: true,

  async headers() {
    return ['/espace-bonheur/:path*'].map(
      (source) => ({
        source,
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'Referrer-Policy', value: 'no-referrer' },
          { key: 'Cache-Control', value: 'private, no-store' },
        ],
      }),
    )
  },

  async redirects() {
    return [
      {
        source: '/acheter-gyroroue-occasion',
        destination: '/acheter-gyroroue',
        permanent: true,
      },
      {
        source: '/2.choisir/gyroroues_bss_202402.jpg',
        destination: '/3.acheter/gyroroues_bss_202402.jpg',
        permanent: true,
      },
      {
        source: '/3.debuter/marques/:path*',
        destination: '/4.debuter/applications%20logo/:path*',
        permanent: true,
      },
      {
        source: '/3.debuter/:path*',
        destination: '/4.debuter/:path*',
        permanent: true,
      },
      {
        source: '/4.guide/:path*',
        destination: '/5.guide/:path*',
        permanent: true,
      },
      {
        source: '/4.dico/:path*',
        destination: '/6.dico/:path*',
        permanent: true,
      },
      {
        source: '/5.boite-a-id%C3%A9es/:path*',
        destination: '/7.boite-a-id%C3%A9es/:path*',
        permanent: true,
      },
      {
        source: '/5.merci/:path*',
        destination: '/8.merci/:path*',
        permanent: true,
      },
      // --- Anciennes URLs obsolètes ---
      //{
      //  source: '/promo',
      //  destination: '/codes-promo',
      //  permanent: true,
      //},
      //{
      //  source: '/CodePromo',
      //  destination: '/codes-promo',
      //  permanent: true,
      //},
      //{
      //  source: '/codes-promo_1',
      //  destination: '/codes-promo',
      //  permanent: true,
      //},
      //{
      //  source: '/choix',
      //  destination: '/choisir-gyroroue',
      //  permanent: true,
      //},
      //{
      //  source: '/Choisir',
      //  destination: '/choisir-gyroroue',
      //  permanent: true,
      //},
      //{
      //  source: '/begin',
      //  destination: '/debuter-gyroroue',
      //  permanent: true,
      //},
      //{
      //  source: '/Debuter',
      //  destination: '/debuter-gyroroue',
      //  permanent: true,
      //},
      //{
      //  source: '/Savoir_Utile',
      //  destination: '/guide-utile-gyroroue',
      //  permanent: true,
      //},
      //{
      //  source: '/SavoirUtile',
      //  destination: '/guide-utile-gyroroue',
      //  permanent: true,
      //},
      //{
      //  source: '/Merci',
      //  destination: '/mille-merci',
      //  permanent: true,
      //},
      //{
      //  source: '/contact',
      //  destination: '/mille-merci',
      //  permanent: true,
      //},
      //{
      //  source: '/mention',
      //  destination: '/mentions',
      //  permanent: true,
      //},
    ]
  },
}

module.exports = nextConfig
