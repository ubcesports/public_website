import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import Header from "./components/header/Header";
import Footer from "./components/Footer";

// UBCEA Wordmark
const stretchPro = localFont({
  src: "./fonts/StretchPro.otf",
  variable: "--font-stretch-pro",
  display: "swap",
});

// Titles
const ethnocentric = localFont({
  src: "./fonts/Ethnocentric.otf",
  variable: "--font-ethnocentric",
  display: "swap",
});

// Headers
const haverbrooke = localFont({
  src: "./fonts/Haverbrooke.otf",
  variable: "--font-haverbrooke",
  display: "swap",
});

const haverbrookeHollow = localFont({
  src: "./fonts/HaverbrookeHollow.otf",
  variable: "--font-haverbrooke-hollow",
  display: "swap",
});

// Game dept headers
const lexendExa = localFont({
  src: "./fonts/LexendExa.woff2",
  variable: "--font-lexend-exa",
  weight: "100 900",
  display: "swap",
});

const russoOne = localFont({
  src: "./fonts/RussoOne.woff2",
  variable: "--font-russo-one",
  weight: "400",
  display: "swap",
});

// Body
const nataSans = localFont({
  src: "./fonts/NataSans.woff2",
  variable: "--font-nata-sans",
  weight: "100 900",
  display: "swap",
});

// Monospace
const cascadiaMono = localFont({
  src: "./fonts/CascadiaMono.woff2",
  variable: "--font-cascadia-mono",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "UBCEA",
    template: "%s | UBCEA",
  },
  description: "UBC Esports Association",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={[
        stretchPro.variable,
        ethnocentric.variable,
        haverbrooke.variable,
        haverbrookeHollow.variable,
        lexendExa.variable,
        russoOne.variable,
        nataSans.variable,
        cascadiaMono.variable,
        "h-full antialiased",
      ].join(" ")}
    >
      <body className="flex min-h-full flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
