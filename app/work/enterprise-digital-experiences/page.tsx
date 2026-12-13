import type { Metadata } from "next";
import EnterpriseCaseStudyPage from "@/components/pages/enterprise-case-study";

export const metadata: Metadata = {
  title: "Enterprise Digital Experiences — Case Study | Karwa® Studios",
  description: "Scalable multi-locale frontend architecture for 140+ global portals: design tokens, reusable HOCs, and sub-second rendering.",
};

export default function Page() {
  return <EnterpriseCaseStudyPage />;
}
