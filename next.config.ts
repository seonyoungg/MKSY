import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: '/img/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] }];
  },
  async redirects() {
    // 기존 정적 사이트의 주소로 들어와도 열리도록
    return [{ source: '/classic.html', destination: '/classic', permanent: false }];
  },
};

export default nextConfig;
