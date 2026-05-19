import { DM_Serif_Display, DM_Sans } from "next/font/google";
import type { Metadata } from "next";

const dmSerifDisplay = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Sign in", template: "%s | Collabify" },
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${dmSerifDisplay.variable} ${dmSans.variable} font-sans`}>
      {children}
    </div>
  );
}
