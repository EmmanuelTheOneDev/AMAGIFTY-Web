import type { Metadata } from "next";
import ExperienceClient from "./ExperienceClient";

export const metadata: Metadata = {
  title: "The Experience | AMAGIFTY",
  description: "An immersive look at AMAGIFTY Visuals & Events, where moments become stories you can feel.",
};

export default function ExperiencePage() {
  return <ExperienceClient />;
}

