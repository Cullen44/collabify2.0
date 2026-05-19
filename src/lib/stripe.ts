import Stripe from "stripe";
import { loadStripe } from "@stripe/stripe-js";

/** Server-side Stripe client. Import only in server components / route handlers. */
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20",
  typescript: true,
});

/** Browser-side Stripe.js promise (singleton). */
let stripePromise: ReturnType<typeof loadStripe>;

export function getStripe() {
  if (!stripePromise) {
    stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);
  }
  return stripePromise;
}
