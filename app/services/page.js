import App from "../../src/App";

export const metadata = {
  title: "Financial Advisory Services",
  description: "Explore Swastik Advisors' financial advisory, Virtual CFO, IPO, startup, e-commerce, and ESG services.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services" },
};

export default function ServicesRoute() {
  return <App />;
}
