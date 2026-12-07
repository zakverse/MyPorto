import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const bricolage = localFont({
  src: "./fonts/bricolage-grotesque.woff2",
  variable: "--font-bricolage",
  weight: "600 800",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter.woff2",
  variable: "--font-inter",
  weight: "400 700",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  variable: "--font-jetbrains",
  weight: "400 600",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F6FB" },
    { media: "(prefers-color-scheme: dark)", color: "#0F1420" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Dzaki Khothir — AI / ML & Software Engineering Portfolio",
  description:
    "Portfolio of Dzaki Khothir, Informatics Engineering student at Telkom University. Building practical software, computer vision systems, machine learning applications, and full-stack web platforms.",
  authors: [{ name: "Dzaki Khothir", url: "https://github.com/zakverse" }],
  keywords: [
    "Dzaki Khothir",
    "Informatics Engineering",
    "Telkom University",
    "Artificial Intelligence",
    "Machine Learning",
    "Computer Vision",
    "Software Engineering",
    "RoadDamage-AI",
    "PneumoVision-AI",
    "GlukoRisk-AI",
    "Batik-AI",
    "Purwokerto",
  ],
  openGraph: {
    title: "Dzaki Khothir — AI / ML & Software Engineering Portfolio",
    description:
      "Building practical software and AI solutions through machine learning, data, and modern web technologies.",
    url: "https://github.com/zakverse",
    siteName: "Dzaki Khothir Portfolio",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <head>
        {/* Prevent theme flash before first paint; defaults to Light Mode (#F4F6FB) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (_) {}
              })();
            `,
          }}
        />
      </head>
      <body className="font-sans min-h-screen flex flex-col text-slate-800 dark:text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
