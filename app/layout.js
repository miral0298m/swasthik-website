import "./globals.css";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://swastikadvisors.com"),
  title: {
    default: "Swastik Advisors | Strategic Financial Advisory",
    template: "%s | Swastik Advisors",
  },
  description: "Strategic financial advisory for modern businesses.",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "Swastik Advisors",
    images: [{ url: "/images/team/swasthik_banner.PNG", width: 1536, height: 1024, alt: "Swastik Advisors" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://swastikadvisors.com";
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    name: "Swastik Advisors",
    url: siteUrl,
    email: "contact@swastikadvisors.com",
    telephone: "+91-9131438018",
    description: "Strategic financial advisory for modern businesses.",
    areaServed: "India",
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
