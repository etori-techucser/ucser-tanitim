import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://ucser.com"),
  title: "UÇSER — Akıllı Restoran Sistemleri",
  description:
    "Siparişten Kâra, Tek Sistem. Masa, sipariş, mutfak, stok, kasa ve personel yönetimini tek sistemde birleştirin.",
  openGraph: {
    title: "UÇSER — Akıllı Restoran Sistemleri",
    description: "Siparişten Kâra, Tek Sistem.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "UÇSER — Akıllı Restoran Sistemleri",
    description: "Siparişten Kâra, Tek Sistem.",
    images: ["/og.png"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
