import { Cairo, Almarai } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const almarai = Almarai({
  variable: "--font-almarai",
  subsets: ["arabic"],
  weight: ["300", "400", "700", "800"],
});

export const metadata = {
  title: "صيدليتنا - رعاية صحية متقدمة | Pharmacy Egypt",
  description:
    "صيدليتنا - خدمات صيدلية متميزة في صعيد مصر. توصيل أدوية سريع 24/7، استشارات صيدلية متخصصة، خدمة عملاء موثوقة. نحن نقدم رعاية صحية بأعلى معايير الجودة والمصداقية.",
  keywords: [
    "صيدلية",
    "أدوية",
    "صعيد مصر",
    "توصيل أدوية",
    "استشارات صيدلية",
    "pharmacy",
    "medicines",
    "Pharmacy",
    "خدمات صحية",
    "صيدليتنا مصر",
  ].join(", "),
  authors: [{ name: "Pharmacy Egypt", url: "https://pharmacy.eg" }],
  creator: "Pharmacy Egypt",
  publisher: "Pharmacy Egypt",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://pharmacy.eg",
    languages: {
      ar: "https://pharmacy.eg/ar",
      en: "https://pharmacy.eg/en",
    },
  },
  openGraph: {
    title: "صيدليتنا - رعاية صحية متقدمة",
    description:
      "خدمات صيدلية متميزة بأعلى معايير الجودة والمصداقية. توصيل سريع، استشارات متخصصة، خدمة عملاء 24/7",
    type: "website",
    url: "https://pharmacy.eg",
    siteName: "Pharmacy Egypt",
    locale: "ar_EG",
    images: [
      {
        url: "https://pharmacy.eg/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "صيدليتنا",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "صيدليتنا - رعاية صحية متقدمة",
    description: "خدمات صيدلية متميزة في صعيد مصر. توصيل سريع 24/7",
    images: ["https://pharmacy.eg/twitter-image.jpg"],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "صيدليتنا",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
  colorScheme: "light dark",
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://pharmacy.eg",
    name: "صيدليتنا",
    alternateName: "Pharmacy Egypt",
    image: "https://pharmacy.eg/logo.png",
    description: "خدمات صيدلية متميزة في صعيد مصر",
    telephone: "+20123456789",
    email: "info@pharmacy.eg",
    address: {
      "@type": "PostalAddress",
      streetAddress: "صعيد مصر",
      addressLocality: "مصر",
      addressCountry: "EG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "26.1551",
      longitude: "32.7101",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "23:00",
    },
    sameAs: [
      "https://www.facebook.com/pharmacyegypt",
      "https://www.instagram.com/pharmacyegypt",
      "https://www.whatsapp.com",
    ],
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: "26.1551",
        longitude: "32.7101",
      },
      geoRadius: "50000",
    },
  };

  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${almarai.variable} h-full antialiased`}
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta httpEquiv="x-ua-compatible" content="ie=edge" />
        <meta name="theme-color" content="#0284c7" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta name="apple-mobile-web-app-title" content="Pharmacy" />
        <meta name="mobile-web-app-capable" content="yes" />

        {/* Preconnect to external resources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* Icons */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://pharmacy.eg" />

        {/* Prefetch DNS for performance */}
        <link rel="dns-prefetch" href="//pharmacy.eg" />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white font-cairo">
        {children}
      </body>
    </html>
  );
}
