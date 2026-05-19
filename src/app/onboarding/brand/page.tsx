import type { Metadata } from "next";
import { BrandOnboardingWizard } from "./_wizard";

export const metadata: Metadata = {
  title: "Brand Setup — Collabify",
};

export default function BrandOnboardingPage() {
  return <BrandOnboardingWizard />;
}
