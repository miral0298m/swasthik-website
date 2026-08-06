const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://swastikadvisors.com";

export default function sitemap() {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/services`, changeFrequency: "monthly", priority: 0.9 },
  ];
}
