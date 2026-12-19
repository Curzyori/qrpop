import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "qrpop: ubah link jadi QR",
  description: "Tempel link, QR langsung jadi. Tanpa daftar akun.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
