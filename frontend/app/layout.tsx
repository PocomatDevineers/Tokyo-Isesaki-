import type { Metadata, Viewport } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Tokyo Isesaki | International Education Foundation",
    template: "%s | Tokyo Isesaki",
  },
  description:
    "Tokyo Isesaki International Education Foundation Pvt. Ltd. (MOEST 2082/83 Reg. No. 899) in New Road, Pokhara provides Japanese language teaching and Japan study and work counselling.",
};

export const viewport: Viewport = {
  themeColor: "#172033",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
