import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dante Colli | Backend Developer Portfolio",
  description:
    "Portfolio profesional de Dante Colli, desarrollador backend enfocado en Python, Django, Flask y APIs.",
  metadataBase: new URL("https://dante-colli-portfolio.vercel.app")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
