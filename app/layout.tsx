import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nyashahama.xyz"),
  alternates: { canonical: "/" },
  title: "Nyasha Hama | Software Engineer — Product & Backend",
  description:
    "Product and backend engineer in Cape Town. I launched CaseBaton for hospital theatre teams and DuctDelta for HVAC/R technicians. I also built OrderRail.",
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
      "I launched CaseBaton for hospital theatre teams and DuctDelta for HVAC/R technicians. Explore both projects, OrderRail and my open-source work.",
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
