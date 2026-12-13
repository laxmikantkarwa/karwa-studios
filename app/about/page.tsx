import type { Metadata } from "next";
import AboutPage from "@/components/pages/about";

export const metadata: Metadata = {
  title: "About & Philosophy | Karwa® Studios",
  description: "Laxmikant Karwa — frontend architect and creative engineer: philosophy, operating principles, and verified trajectory.",
};

export default function Page() {
  return <AboutPage />;
}
