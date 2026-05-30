import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Coding Studio | Software House Profesional",
  description:
    "Jasa pembuatan website, landing page, dashboard admin, dan sistem internal untuk UMKM, sekolah, instansi, dan startup kecil.",
  openGraph: {
    title: "Coding Studio | Software House Profesional",
    description:
      "Bangun sistem digital yang rapi, cepat, dan siap dipakai bersama Coding Studio.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
