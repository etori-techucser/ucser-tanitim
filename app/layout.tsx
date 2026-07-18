import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://ucser.com"),
  title: "UÇSER — Akıllı Restoran Sistemleri",
  description:
    "Siparişten Kâra, Tek Sistem. Masa, sipariş, mutfak, stok, kasa ve personel yönetimini tek sistemde birleştirin.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
