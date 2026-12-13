import type { Metadata } from "next";
import CapabilitiesPage from "@/components/pages/capabilities";

export const metadata: Metadata = {
  title: "Capabilities & Stack | Karwa® Studios",
  description: "Production-hardened engineering across frontend architecture, full-stack systems, cloud delivery, and creative interfaces.",
};

export default function Page() {
  return <CapabilitiesPage />;
}
