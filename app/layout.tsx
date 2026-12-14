import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nyashahama.xyz"),
  alternates: { canonical: "/" },
  title: "Nyasha Hama | Software Engineer — Product & Backend",
  description:
    "Product and backend engineer. I own CaseBaton, theatre coordination for private hospitals, DuctDelta, field diagnosis for HVAC/R technicians, and OrderRail, wholesale order intake.",
  keywords: [
    "Nyasha Hama",
    "Software Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Go",
    "Cape Town",
  ],
  openGraph: {
    title: "Nyasha Hama | Software Engineer — Product & Backend",
    description:
      "Products I own end to end: CaseBaton, DuctDelta and OrderRail, plus correctness work across TxProof, Turso and CrossHair.",
    url: "/",
    siteName: "Nyasha Hama",
    type: "website",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
