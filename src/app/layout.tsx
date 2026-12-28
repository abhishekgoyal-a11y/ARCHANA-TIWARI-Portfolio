import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { personal } from "@/data/personal";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://archana-tiwari.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Archana Tiwari | Technical Program Manager · PMP® · ISTQB CTAL",
    template: "%s | Archana Tiwari",
  },
  description:
    "Portfolio of Archana Tiwari — Technical Program Manager with 17+ years at Samsung Electronics. PMP® certified, ISTQB Advanced CTAL Test Manager. Program delivery across Samsung wearables, Galaxy S / Fold / Flip, SmartThings, and SmartView.",
  keywords: [
    "Archana Tiwari",
    "Technical Program Manager",
    "TPM",
    "Agile Delivery Lead",
    "Program Manager",
    "Product Owner",
    "Product Manager",
    "PMP",
    "Project Management Professional",
    "ISTQB",
    "ISTQB Advanced",
    "CTAL Test Manager",
    "Scrum Master",
    "Samsung Electronics",
    "Samsung SRIN",
    "Samsung Wearables",
    "Galaxy S-series",
    "Galaxy Fold",
    "Galaxy Flip",
    "SmartThings",
    "SmartView",
    "Mobile Testing",
    "Android",
    "Jira",
    "Confluence",
    "MS Project",
    "PI Planning",
    "RAID Management",
    "Release Management",
    "ChatGPT",
    "Claude",
    "Generative AI",
    "Ghaziabad",
    "Noida",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title:
      "Archana Tiwari | Technical Program Manager · PMP®",
    description:
      "17+ years at Samsung Electronics — TPM, PMP® certified, ISTQB CTAL Test Manager. Wearables, Galaxy, SmartThings, SmartView.",
    siteName: `${personal.name} — Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Archana Tiwari | Technical Program Manager",
    description:
      "17+ years at Samsung Electronics. PMP® · ISTQB CTAL. Wearables, Galaxy, SmartThings, SmartView.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: "Technical Program Manager",
  email: `mailto:${personal.email}`,
  telephone: personal.phone,
  url: siteUrl,
  sameAs: [personal.links.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ghaziabad",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Organization",
    name: "Samsung Electronics",
  },
  knowsAbout: [
    "Technical Program Management",
    "Agile Delivery",
    "Scrum",
    "PI Planning",
    "Product Management",
    "Release Management",
    "RAID Management",
    "Risk Management",
    "Stakeholder Management",
    "Quality Engineering",
    "Test Strategy",
    "Mobile Testing",
    "Android",
    "Jira",
    "Confluence",
    "PMP",
    "ISTQB",
    "ChatGPT",
    "Claude",
    "Generative AI",
    "Samsung Wearables",
    "Galaxy S-series",
    "SmartThings",
    "SmartView",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Script
          id="ld-person"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
