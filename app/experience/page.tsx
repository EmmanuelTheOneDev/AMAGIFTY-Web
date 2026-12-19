import type { Metadata } from "next";
import ExperienceClient from "./ExperienceClient";

export const metadata: Metadata = {
  title: "The Experience",
  description: "An immersive look at AMAGIFTY Visuals & Events, where moments become stories you can feel.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return <ExperienceClient />;
}
