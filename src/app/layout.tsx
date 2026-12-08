import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Roboto, Open_Sans, Lato, Poppins, Montserrat, Source_Sans_3, Plus_Jakarta_Sans } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { DisplayProvider } from "@/components/providers/DisplayProvider";
import { defaultLocale } from "@/i18n/config";

const plusJakartaSans = Plus_Jakarta_Sans({
 variable: "--font-plus-jakarta-sans",
 subsets: ["latin"],
 display: "swap",
});

const geistSans = Geist({
 variable: "--font-geist-sans",
 subsets: ["latin"],
});

const geistMono = Geist_Mono({
 variable: "--font-geist-mono",
 subsets: ["latin"],
});

// Additional Google Fonts for display settings
const inter = Inter({
 variable: "--font-inter",
 subsets: ["latin"],
 display: "swap",
});

const roboto = Roboto({
 variable: "--font-roboto",
 subsets: ["latin"],
 weight: ["400", "500", "700"],
 display: "swap",
});

const openSans = Open_Sans({
 variable: "--font-open-sans",
 subsets: ["latin"],
 display: "swap",
});

const lato = Lato({
 variable: "--font-lato",
 subsets: ["latin"],
 weight: ["400", "700"],
 display: "swap",
});

const poppins = Poppins({
 variable: "--font-poppins",
 subsets: ["latin"],
 weight: ["400", "500", "600", "700"],
 display: "swap",
});

const montserrat = Montserrat({
 variable: "--font-montserrat",
 subsets: ["latin"],
 display: "swap",
});

const sourceSans = Source_Sans_3({
 variable: "--font-source-sans",
 subsets: ["latin"],
 display: "swap",
});

export const metadata: Metadata = {
 title: "urcrm",
 description: "urcrm - Our CRM is Your CRM",
};

export default async function RootLayout({
 children,
}: {
 children: React.ReactNode;
}) {
 const messages = await getMessages();

 const fontVariables = [
  plusJakartaSans.variable,
  geistSans.variable,
  geistMono.variable,
  inter.variable,
  roboto.variable,
  openSans.variable,
  lato.variable,
  poppins.variable,
  montserrat.variable,
  sourceSans.variable,
 ].join(" ");

 return (
  <html
   lang={defaultLocale}
   className={`${fontVariables} h-full antialiased`}
  >
   <head>
    <link rel="manifest" href="/site.webmanifest" />
   </head>
   <body className="min-h-full flex flex-col transition-colors duration-200">
    <NextIntlClientProvider messages={messages}>
     <ThemeProvider>
      <DisplayProvider>{children}</DisplayProvider>
     </ThemeProvider>
    </NextIntlClientProvider>
   </body>
  </html>
 );
}
