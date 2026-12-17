import type { Metadata } from "next";
import SummaryView from "@/components/SummaryView";

export const metadata: Metadata = { title: "Your result" };

export default function SummaryPage() {
  return <SummaryView />;
}
