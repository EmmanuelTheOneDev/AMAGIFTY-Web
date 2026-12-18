import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Experience | AMAGIFTY",
  description: "An immersive look at AMAGIFTY Visuals & Events, where moments become stories you can feel.",
};

export default function ExperienceLayout({ children }: { children: React.ReactNode }) {
  return children;
}

