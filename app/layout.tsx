import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import "./globals.css";

// The text face of the talk slides.
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-plex-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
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
      className={`${plexSans.variable} ${plexMono.variable}`}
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
