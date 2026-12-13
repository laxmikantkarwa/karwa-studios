import type { Metadata } from "next";
import PlaygroundPage from "@/components/pages/playground";

export const metadata: Metadata = {
  title: "Lab / Playground | Karwa® Studios",
  description: "Experiments, prototypes, and creative computation: local LLMs, shaders, kinetic type, and spring physics.",
};

export default function Page() {
  return <PlaygroundPage />;
}
