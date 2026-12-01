import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { withBase } from "@/lib/base-path";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://reader.johan.cl";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Aletheia Reader - Lector Bíblico de Alto Confort y Tinta Electrónica",
  description: "Componente de lectura bíblica modular, responsivo y de alto rendimiento con emulación de tinta electrónica, accesibilidad WCAG 2.2 AA (objetivo AAA) y mitigación de fatiga visual.",
  applicationName: "Aletheia Reader",
  manifest: withBase("/manifest.webmanifest"),
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    siteName: "Aletheia Reader",
    title: "Aletheia Reader - Lector Bíblico de Alto Confort",
    description: "Lectura bíblica con emulación de tinta electrónica, narración por voz y accesibilidad WCAG 2.2 AAA.",
    images: [{ url: withBase("/icon-512.png"), width: 512, height: 512, alt: "Aletheia Reader" }],
  },
  twitter: {
    card: "summary",
    title: "Aletheia Reader - Lector Bíblico de Alto Confort",
    description: "Lectura bíblica con emulación de tinta electrónica, narración por voz y accesibilidad WCAG 2.2 AAA.",
    images: [withBase("/icon-512.png")],
  },
  icons: {
    icon: withBase("/icon-192.png"),
    apple: withBase("/icon-192.png"),
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Aletheia",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FDFBF6" },
    { media: "(prefers-color-scheme: dark)", color: "#1A1A1A" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full">
      <head>
        <link rel="apple-touch-icon" href={withBase("/icon-192.png")} sizes="192x192" />
      </head>
      <body className="h-full min-h-screen antialiased">
        <ServiceWorkerRegister />
        {children}
      </body>
    </html>
  );
}
