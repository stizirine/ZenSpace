import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: "standalone", // CRITIQUE pour Docker
  images: {
    remotePatterns: [
      {
        protocol: "https" as const,
        hostname: "**", // Autorise les images externes si besoin
      },
    ],
  },
};

export default withNextIntl(nextConfig);
