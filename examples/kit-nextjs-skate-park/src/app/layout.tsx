
import "./globals.css";
import { Roboto } from "next/font/google";
import { getLocale } from "next-intl/server";

// Configure the font
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
  variable: "--font-roboto",
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const dir = locale.startsWith("ar-EG") ? "rtl" : "ltr";
  //const dir = locale === 'ar-EG' ? 'rtl' : 'ltr';


  return (
    <html lang={locale} dir={dir} className={roboto.variable}>
      <head>
        <link
          rel="preconnect"
          href="https://edge-platform.sitecorecloud.io"
          crossOrigin="anonymous"
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  );
}
