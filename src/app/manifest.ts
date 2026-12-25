import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mama DD's African Kitchen",
    short_name: "Mama DD's",
    description: "Home-cooked Nigerian food in Enschede. Order jollof rice, egusi soup, fufu and more on WhatsApp.",
    start_url: '/',
    display: 'standalone',
    background_color: '#0D0D0D',
    theme_color: '#D32F2F',
    icons: [
      {
        src: '/favicon.png',
        sizes: 'any',
        type: 'image/png',
      },
      {
        src: '/logo.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
