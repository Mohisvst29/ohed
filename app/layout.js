import { Inter } from "next/font/google";
import "./globals.css";
import SaleBanner from "@/components/sale-banner";
import Navbar from "@/components/navbar";
import ModernFooter from "@/components/modern-footer";
import WhatsAppPopup from "@/components/whatsapp-popup";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: {
    default: "مياه أحد - من أحد ... تبدأ الحكاية",
    template: "%s | مياه أحد",
  },
  description:
    "رائدون في صناعة المياه المعبأة منذ عام 1991 في المدينة المنورة. نقدم أجود أنواع المياه المعبأة والمنتجات المائية عالية الجودة لجميع أنحاء المملكة العربية السعودية.",
  keywords: [
    "مياه أحد",
    "مياه معبأة",
    "المدينة المنورة",
    "مياه شرب",
    "مياه طبيعية",
    "توصيل مياه",
    "Ohod Water",
    "bottled water",
    "Medina",
    "Saudi Arabia",
  ],
  authors: [{ name: "مياه أحد" }],
  creator: "مياه أحد",
  publisher: "مياه أحد",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://www.ohodwater.com/"),
  alternates: {
    canonical: "/",
    languages: {
      "ar-SA": "/",
      "en-US": "/en",
    },
  },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: "https://www.ohodwater.com/",
    title: "مياه أحد - من أحد ... تبدأ الحكاية",
    description:
      "رائدون في صناعة المياه المعبأة منذ عام 1991 في المدينة المنورة. نقدم أجود أنواع المياه المعبأة والمنتجات المائية عالية الجودة.",
    siteName: "مياه أحد",
    images: [
      {
        url: "/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: "مياه أحد - شعار الشركة",
      },
      {
        url: "/apple-touch-icon.png",
        width: 180,
        height: 180,
        alt: "مياه أحد",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "مياه أحد - من أحد ... تبدأ الحكاية",
    description:
      "رائدون في صناعة المياه المعبأة منذ عام 1991 في المدينة المنورة",
    images: ["/android-chrome-512x512.png"],
    creator: "@ohodwater",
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
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "mask-icon",
        url: "/safari-pinned-tab.svg",
        color: "#2563eb",
      },
    ],
  },
  manifest: "/site.webmanifest",
  other: {
    "msapplication-TileColor": "#2563eb",
    "theme-color": "#ffffff",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        {/* ✅ Facebook Domain Verification */}
        <meta
          name="facebook-domain-verification"
          content="6lxx2a4iarqmn4fpymu1t2v9s8w30f"
        />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="format-detection" content="telephone=no" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "مياه أحد",
              alternateName: "Ohod Water",
              url: "https://ohodwater.com",
              logo: "https://ohodwater.com/android-chrome-512x512.png",
              description:
                "رائدون في صناعة المياه المعبأة منذ عام 1991 في المدينة المنورة",
              foundingDate: "1991",
              address: {
                "@type": "PostalAddress",
                addressLocality: "المدينة المنورة",
                addressCountry: "SA",
              },
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer service",
                availableLanguage: ["Arabic", "English"],
              },
              sameAs: [
                "https://twitter.com/ohodwater",
                "https://instagram.com/ohodwater",
                "https://facebook.com/ohodwater",
              ],
            }),
          }}
        />
      </head>
      <body className={inter.className}>
        <SaleBanner />
        <Navbar />
        <main>{children}</main>
        <ModernFooter />
        <WhatsAppPopup />

        {/* ✅ Bevatel Chat Widget Script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(d,t) {
                var BASE_URL="https://chat.bevatel.com";
                var g=d.createElement(t),s=d.getElementsByTagName(t)[0];
                g.src=BASE_URL+"/packs/js/sdk.js";
                g.defer = true;
                g.async = true;
                s.parentNode.insertBefore(g,s);
                g.onload=function(){
                  window.socialAppSDK.run({
                    websiteToken: 'mJMf4cioC1znbCh1pvDrFFKR',
                    baseUrl: BASE_URL
                  })
                }
              })(document,"script");
            `,
          }}
        />
      </body>
    </html>
  );
}
