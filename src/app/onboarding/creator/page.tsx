import type { Metadata } from "next";
import { CreatorOnboardingWizard } from "./_wizard";

export const metadata: Metadata = {
  title: "Creator Setup — Collabify",
};

export default function CreatorOnboardingPage() {
  return <CreatorOnboardingWizard />;
}
