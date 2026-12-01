import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Quicksand } from "next/font/google";
import { AosProvider } from "@/components/AosProvider";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-dm-sans",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-quicksand",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Aditya Saini | Java Backend Developer & Software Engineer",
  description:
    "Java Backend Developer specializing in Spring Boot, Spring Security, PostgreSQL, OAuth2, Redis, and AI-integrated backend architectures.",
  icons: {
    icon: "/img/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${quicksand.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"
        />
      </head>
      <body className="bg-[#050505] text-white antialiased">
        <AosProvider>{children}</AosProvider>
      </body>
    </html>
  );
}
