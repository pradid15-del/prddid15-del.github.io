import type { MetadataRoute } from 'next';

// Lets phones "Add to Home Screen" and open the shop app full-screen like a normal app.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'บันทึกรายรับรายจ่าย',
    short_name: 'ร้านค้า',
    description: 'ระบบบัญชีและจัดการสต๊อกร้านค้า',
    start_url: '/',
    display: 'standalone',
    background_color: '#F8F5FF',
    theme_color: '#5636A8',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
