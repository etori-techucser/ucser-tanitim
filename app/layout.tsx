import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "RestoFlow — Restoranınızın Akıllı İşletim Sistemi",
  description:
    "Masa, sipariş, mutfak, stok, kasa ve personel yönetimini tek sistemde birleştirin.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
