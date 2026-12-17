import type { Metadata } from "next";
import PlayView from "@/components/PlayView";

export const metadata: Metadata = { title: "Playing" };

export default function PlayPage() {
  return <PlayView />;
}
