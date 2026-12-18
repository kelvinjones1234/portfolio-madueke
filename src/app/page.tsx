import { PortfolioShell } from "@/components/PortfolioShell";
import { getPublishedContent } from "@/lib/portfolioData";

export default async function Home() {
  const content = await getPublishedContent();
  return <PortfolioShell content={content} />;
}
