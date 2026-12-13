import type { Metadata } from "next";
import WorkPage from "@/components/pages/work";

export const metadata: Metadata = {
  title: "Selected Work | Karwa® Studios",
  description: "Things I’ve helped build: enterprise systems, agentic AI workflows, on-device inference, and creative computation.",
};

export default function Page() {
  return <WorkPage />;
}
