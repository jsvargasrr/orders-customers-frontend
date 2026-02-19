import { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: 'Orders Management System',
    template: '%s | Orders Management System',
  },
  description: 'Manage and create orders efficiently',
  keywords: ['orders', 'management', 'e-commerce'],
  authors: [{ name: 'Orders Team' }],
  creator: 'Orders Team',
  publisher: 'Orders Team',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('http://localhost:3002'),
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'http://localhost:3002',
    siteName: 'Orders Management System',
    title: 'Orders Management System',
    description: 'Manage and create orders efficiently',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Orders Management System',
    description: 'Manage and create orders efficiently',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}
