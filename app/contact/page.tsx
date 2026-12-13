import type { Metadata } from "next";
import ContactPage from "@/components/pages/contact";

export const metadata: Metadata = {
  title: "Contact | Karwa® Studios",
  description: "Start a conversation about frontend architecture, design systems, AI workflows, or creative engineering.",
};

export default function Page() {
  return <ContactPage />;
}
