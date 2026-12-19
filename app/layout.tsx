import type { Metadata } from "next";
import { Schibsted_Grotesk, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/constants/site";

const body = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const heading = Schibsted_Grotesk({
  variable: "--font-heading",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Atilla Mercimek — Yazılım Mühendisi",
  description:
    "Java, .NET, React ve Flutter ile kurumsal izleme, analiz ve planlama yazılımları geliştiren yazılım mühendisi.",
};

/** Kayıtlı temayı ilk çizimden önce uygular, böylece açık temada koyu ekran görünüp kaybolmaz. */
const themeScript = `try{if(localStorage.getItem("theme")==="light"){document.documentElement.classList.replace("dark","light")}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className="dark" suppressHydrationWarning>
      <body className={`${body.variable} ${heading.variable}`}>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
