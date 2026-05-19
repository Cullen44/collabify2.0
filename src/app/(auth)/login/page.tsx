import dynamic from "next/dynamic";

const NAVY = "#111755";
const GOLD = "#C9A84C";
const CREAM = "#FDF8EF";

const LoginForm = dynamic(
  () => import("./_form").then((m) => ({ default: m.LoginForm })),
  {
    ssr: false,
    loading: () => <div className="h-96 w-full max-w-sm animate-pulse rounded-2xl bg-white/60" />,
  },
);

export default function LoginPage() {
  return (
    <div className="flex min-h-screen">
      {/* ── Left panel: navy brand panel ── */}
      <div
        className="hidden lg:flex lg:w-[45%] flex-col justify-between p-12"
        style={{ backgroundColor: NAVY }}
      >
        <div>
          <span className="text-2xl font-display font-normal tracking-tight text-white">
            Collab<span style={{ color: GOLD }}>ify</span>
          </span>
        </div>

        <div className="space-y-6">
          <h1
            className="text-5xl font-display leading-tight text-white"
            style={{ letterSpacing: "-0.02em" }}
          >
            Where brands meet
            <br />
            <span style={{ color: GOLD }}>their creators.</span>
          </h1>
          <p className="text-lg leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
            Flash deals, campaign briefs, UGC listings — all in one place.
            Find the perfect match for every campaign.
          </p>
        </div>

        <p className="text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
          © {new Date().getFullYear()} Collabify. All rights reserved.
        </p>
      </div>

      {/* ── Right panel: form (client-only) ── */}
      <div
        className="flex flex-1 flex-col items-center justify-center p-6 sm:p-12"
        style={{ backgroundColor: CREAM }}
      >
        {/* Mobile logo */}
        <div className="mb-8 lg:hidden">
          <span
            className="text-2xl font-display font-normal tracking-tight"
            style={{ color: NAVY }}
          >
            Collab<span style={{ color: GOLD }}>ify</span>
          </span>
        </div>

        <LoginForm />
      </div>
    </div>
  );
}
