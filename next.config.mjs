import { withMicrofrontends } from '@vercel/microfrontends/next/config'

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: '/simulation', destination: '/palletshuttle/simulation', permanent: false },
      { source: '/simulation/:path*', destination: '/palletshuttle/simulation/:path*', permanent: false },
      { source: '/palletshuttle', destination: '/palletshuttle/simulation', permanent: false },
    ]
  },
  async headers() {
    return [
      {
        // Allow the ElevenLabs ConvAI click-to-call widget to access the
        // microphone. The browser's default Permissions-Policy only grants
        // microphone/autoplay to `self`, which can block the WebRTC call the
        // widget initiates against the ElevenLabs origin.
        source: '/:path*',
        headers: [
          {
            key: 'Permissions-Policy',
            value:
              'microphone=(self "https://elevenlabs.io" "https://api.elevenlabs.io"), autoplay=(self "https://elevenlabs.io" "https://api.elevenlabs.io")',
          },
        ],
      },
    ]
  },
}

export default withMicrofrontends(nextConfig)
