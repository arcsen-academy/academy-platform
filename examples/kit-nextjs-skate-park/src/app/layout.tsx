import "./globals.css";
import { Roboto } from "next/font/google";
import { getLocale } from "next-intl/server";
import { routing } from "src/i18n/routing";

// Configure the font
const roboto = Roboto({
  subsets: ["latin"], // required subset
  weight: ["300", "400", "500", "700"], // weights you need
  display: "swap", // ensures non-blocking text rendering
  variable: "--font-roboto", // optional CSS variable for easier usage
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let locale: string = routing.defaultLocale;

  try {
    locale = await getLocale();
  } catch {
    locale = routing.defaultLocale;
  }

  const isRtl = locale.toLowerCase().startsWith("ar");

  return (
    <html
      lang={locale}
      dir={isRtl ? "rtl" : "ltr"}
      className={roboto.variable}
    >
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