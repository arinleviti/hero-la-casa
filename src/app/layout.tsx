

import type { Metadata } from "next";
import { geistSans, montserrat, oswald, anton, alfaSlab, kalam } from "./fonts";
import "./globals.css";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/footer";
import Overlay from "./components/LandingPage/overlay";
import Script from "next/script";
import ConsentAnalytics from "./components/Analytics/consent-analytics";
//import Snow from "./components/snow/snow";

export const metadata: Metadata = {
  title: "HERO - La Casa del Burger",
  description: "Hero Burger a Predazzo: hamburger gourmet, patatine non fritte, opzioni vegan e gluten free. Locale moderno e atmosfera accogliente.",
  icons: {
    icon: "/logo-colors-mini.ico",
  },
  robots: {
    index: true,      // allow indexing
    follow: true,     // allow following links
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {


  return (
    <html lang="it">
      <head>
        {/* Open Graph Meta Tags */}
        <meta property="og:title" content="HERO - La Casa del Burger" />
        <meta property="og:description" content="Hero Burger a Predazzo ti accoglie con hamburger gourmet di carne, pesce e opzioni vegan o gluten free. Locale moderno e raffinato, patatine non fritte e salse gourmet, atmosfera calda e accogliente. Scopri il nostro menu e vivi un’esperienza unica oltre i confini del burger." />
        <meta property="og:image" content="https://herolacasadelburger.it/logos/logo-colors.jpg" />
        <meta property="og:url" content="https://herolacasadelburger.it" />
        <meta property="og:type" content="website" />

        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="HERO - La Casa del Burger" />
        <meta name="twitter:description" content="Hero Burger a Predazzo ti accoglie con hamburger gourmet di carne, pesce e opzioni vegan o gluten free. Locale moderno e raffinato, patatine non fritte e salse gourmet, atmosfera calda e accogliente. Scopri il nostro menu e vivi un’esperienza unica oltre i confini del burger." />
        <meta name="twitter:image" content="https://herolacasadelburger.it/logos/logo-colors.jpg" />
        <Script
          id="cookie-script"
          src="//cdn.cookie-script.com/s/3c774cdc92826ee08b23abd6f6017a11.js"
          strategy="afterInteractive"
          type="text/javascript"
          charSet="UTF-8"
        />

      </head>
      <body className={`${geistSans.variable} ${montserrat.variable} ${oswald.variable} ${anton.variable} ${alfaSlab.variable} ${kalam.variable}`}>
        {/* <Snow />   {❄ Snow overlay } */}
        <Overlay /> 

        <Navbar />
        {children}
        <Footer />
        <ConsentAnalytics gaId="G-468DWJLVY4" />
      </body>
    </html>
  );
}
