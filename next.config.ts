import { NextConfig } from 'next';
import nextIntlPlugin from 'next-intl/plugin';

const withNextIntl = nextIntlPlugin();

const nextConfig: NextConfig = {
};

export default withNextIntl(nextConfig);
