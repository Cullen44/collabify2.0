import dynamic from "next/dynamic";
import Link from "next/link";

const NAVY = "#111755";
const GOLD = "#C9A84C";
const CREAM = "#FDF8EF";

const ForgotPasswordForm = dynamic(
  () => import("./_form").then((m) => ({ default: m.ForgotPasswordForm })),
  {
    ssr: false,
    loading: () => <div className="h-64 w-full animate-pulse rounded-2xl bg-white/60" />,
  },
);

export default function ForgotPasswordPage() {
  return (
    <div
      className="flex min-h-screen items-center justify-center p-6"
      style={{ backgroundColor: CREAM }}
    >
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="mb-10 text-center">
          <Link
            href="/"
            className="text-2xl font-display font-normal tracking-tight"
            style={{ color: NAVY }}
          >
            Collab<span style={{ color: GOLD }}>ify</span>
          </Link>
        </div>

        <ForgotPasswordForm />
      </div>
    </div>
  );
}
