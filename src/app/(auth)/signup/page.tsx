import dynamic from "next/dynamic";

const NAVY = "#111755";
const GOLD = "#C9A84C";
const CREAM = "#FDF8EF";

const SignupForm = dynamic(
  () => import("./_form").then((m) => ({ default: m.SignupForm })),
  {
    ssr: false,
    loading: () => <div className="h-[560px] w-full animate-pulse rounded-2xl bg-white/60" />,
  },
);

export default function SignupPage() {
  return (
    <div className="flex min-h-screen">
      {/* ── Left panel ── */}
      <div
        className="hidden lg:flex lg:w-[45%] flex-col justify-between p-12"
        style={{ backgroundColor: NAVY }}
      >
        <div>
          <span className="text-2xl font-display font-normal tracking-tight text-white">
            Collab<span style={{ color: GOLD }}>ify</span>
          </span>
        </div>

        <div className="space-y-8">
          <div className="space-y-4">
            <h1
              className="text-5xl font-display leading-tight text-white"
              style={{ letterSpacing: "-0.02em" }}
            >
              Join the creator
              <br />
              <span style={{ color: GOLD }}>economy.</span>
            </h1>
            <p className="text-lg leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
              Whether you&apos;re a creator building your brand or a business seeking authentic
              voices — Collabify brings you together.
            </p>
          </div>

          <div className="space-y-3">
            {[
              "Smart creator–brand matching",
              "Flash deals & campaign briefs",
              "Secure payments & contracts",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: GOLD }} />
                <span className="text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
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

        <div className="w-full max-w-sm">
          <SignupForm />
        </div>
      </div>
    </div>
  );
}
