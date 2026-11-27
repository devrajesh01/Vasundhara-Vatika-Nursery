import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geist = localFont({
  src: "./fonts/geist-latin-variable.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});

const fredoka = localFont({
  src: "./fonts/fredoka-latin-variable.woff2",
  variable: "--font-fredoka",
  weight: "300 700",
  display: "swap",
});

const dmSans = localFont({
  src: "./fonts/dm-sans-latin-variable.woff2",
  variable: "--font-dm-sans",
  weight: "100 1000",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vasundhara Vatika Nursery",
  description: "Vasundhara Vatika Nursery — Curated plants, garden essentials, and botanical care.",
  icons: {
    icon: [{ url: "/icon1.png", type: "image/png", sizes: "96x96" }],
    shortcut: "/icon1.png",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${fredoka.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
