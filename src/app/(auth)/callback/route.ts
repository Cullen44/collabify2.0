import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  // Role may be forwarded from the OAuth initiation (Google signup flow)
  const roleParam = searchParams.get("role");

  if (!code) {
    return NextResponse.redirect(`${origin}/login?error=missing_code`);
  }

  const supabase = createRouteHandlerClient({ cookies });

  const { data, error } = await supabase.auth.exchangeCodeForSession(code);

  if (error || !data.session) {
    return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`);
  }

  const { user } = data.session;
  const metadata = user.user_metadata ?? {};

  const name: string =
    metadata.name ??
    metadata.full_name ??
    user.email?.split("@")[0] ??
    "User";

  const role: "CREATOR" | "BRAND" =
    (roleParam === "BRAND" || metadata.role === "BRAND") ? "BRAND" : "CREATOR";

  // Ensure a matching User row exists in Prisma (idempotent upsert)
  await prisma.user.upsert({
    where: { email: user.email! },
    update: {},
    create: {
      id: user.id,
      email: user.email!,
      name,
      role,
    },
  });

  return NextResponse.redirect(`${origin}/dashboard`);
}
