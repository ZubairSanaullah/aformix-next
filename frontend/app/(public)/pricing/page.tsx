import { generateSEO } from "@/lib/seo";
import Pricing from "@/components/Pricing";

export const metadata = generateSEO({
  title: "Ways to Work With Aformix | Digital Product Studio",
  description:
    "From new products to existing systems, we build, rebuild, and extend digital products around the problem at hand.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <main className="pt-24">
      <Pricing headingLevel="h1" />
    </main>
  );
}