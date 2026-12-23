import type { Metadata } from "next";
import { Inter, Source_Serif_4, JetBrains_Mono } from "next/font/google";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-source-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://andreastersenov.github.io"),
  title: "Andreas Tersenov — Cosmology and AI",
  description:
    "Cosmologist and GECO postdoctoral fellow at the University of Virginia. Weak gravitational lensing, simulation-based inference, and deep learning for the physical sciences.",
  // Link previews. Title and description are filled in from each page's own.
  openGraph: { type: "website", siteName: "Andreas Tersenov", images: [{ url: "/og/site.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

// Inline pre-hydration script that reads the theme from localStorage before
// React mounts. Prevents a flash of the wrong theme on first paint.
const themeBootstrap = `
(function() {
  try {
    var t = localStorage.getItem('at-theme') || 'light';
    document.documentElement.setAttribute('data-theme', t);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sourceSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>
        <div className="page-wrap">
          <Nav />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
