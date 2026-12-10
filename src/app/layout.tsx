import "@/styles/globals.css";
import { GlobalContext } from "@/context";

type Props = {
  children: React.ReactNode;
};

export const instant = false;

export default async function RootLayout({ children }: Props) {
  const env = {
    VERSION: process.env.VERSION,
  };
  const lang = "en";
  const linkProps = {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous" as any,
  };

  return (
    <html lang={lang}>
      <head>
        <link rel="icon" href="/meta/favicon.ico" sizes="32x32" />
        <link rel="icon" href="/meta/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/meta/icon.png" />
        <meta name="distribution" content={`v${process.env.VERSION}`} />
        <link rel="preload" href={`/fonts/poppins.woff2`} {...linkProps} />
        <link
          rel="preload"
          href={`/fonts/poppins-semibold.woff2`}
          {...linkProps}
        />
        <link rel="preload" href={`/fonts/blatant.woff2`} {...linkProps} />
      </head>
      <body>
        <GlobalContext env={env}>{children}</GlobalContext>
      </body>
    </html>
  );
}
