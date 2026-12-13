import type { Metadata } from "next";
import DealerCaseStudyPage from "@/components/pages/dealer-case-study";

export const metadata: Metadata = {
  title: "Dealer Marketing Asset Generator — Case Study | Karwa® Studios",
  description: "From campaign creation to intelligent workflows: AI-assisted, brand-compliant dealer marketing assets.",
};

export default function Page() {
  return <DealerCaseStudyPage />;
}
