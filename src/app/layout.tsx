import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { baseOpenGraph } from "./sharedMetadata";
import { SITE_URL } from "@/constants";
import TransitionProvider from "@/components/transitionProvider";
import { THEME_SCRIPT } from "@/components/themeScript";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Bounce, ToastContainer } from "react-toastify";
import { Cursor } from "@/components/cursor";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  fallback: ["system-ui", "arial"],
});
// const googleAnalyticsId = process.env.GOOGLE_ANALYTICS_ID as string;

const description =
  "Pranjal Lakra — QA Lead and frontend developer at Zendr Business. I build web apps with TypeScript, React and Next.js, then test them with Playwright.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Pranjal Lakra | QA Lead & Frontend Developer",
    template: "%s | Pranjal Lakra",
  },
  description,
  authors: [{ name: "Pranjal Lakra" }],
  openGraph: {
    ...baseOpenGraph,
    url: "/",
    title: "Pranjal Lakra | QA Lead & Frontend Developer",
    description,
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
    title: "Pranjal Lakra | QA Lead & Frontend Developer",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: THEME_SCRIPT may add `dark` before hydration.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className={`${inter.className} text-ink bg-page-from`}>
        <ToastContainer
          position="bottom-right"
          autoClose={1000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
          transition={Bounce}
        />
        <Cursor />
        <TransitionProvider>{children}</TransitionProvider>
        <GoogleAnalytics gaId="G-7ELZ2SBZKF" />
      </body>
    </html>
  );
}
