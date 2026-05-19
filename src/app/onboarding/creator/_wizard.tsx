"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

// ─── Brand tokens ─────────────────────────────────────────────────────────────

const NAVY = "#111755";
const GOLD = "#C9A84C";
const TOTAL_STEPS = 6;

// ─── Constants ────────────────────────────────────────────────────────────────

const PLATFORMS = ["YouTube", "Instagram", "TikTok", "Podcast", "LinkedIn", "Twitch"];

const NICHE_TAGS = [
  "Beauty & Skincare", "Fashion & Style", "Fitness & Health", "Food & Cooking",
  "Travel & Adventure", "Tech & Gaming", "Business & Finance", "Parenting & Family",
  "Music & Entertainment", "Arts & DIY", "Sports & Outdoors", "Pets & Animals",
  "Education & Learning", "Comedy", "Lifestyle", "Sustainability & Eco",
  "Mental Health & Wellness", "Photography", "Automotive", "Real Estate",
];

const HARD_EXCLUSIONS = [
  "Gambling", "Crypto/NFTs", "MLM/Direct Sales", "Alcohol Brands",
  "Political Campaigns", "Adult Content", "Fast Food", "Tobacco",
  "Firearms", "Payday Loans",
];

const GEO_OPTIONS = [
  "United States", "United Kingdom", "Canada", "Australia", "Germany",
  "France", "Brazil", "India", "Mexico", "Spain", "Italy", "Netherlands",
  "Sweden", "Japan", "South Korea", "Singapore", "UAE", "South Africa",
  "Nigeria", "Philippines", "Indonesia", "Argentina",
];

const STEP_TITLES = [
  "Basic Info",
  "Platforms & Niche",
  "Audience Data",
  "Your Rates",
  "Media Kit",
  "Hard Exclusions",
];

const STEP_DESCRIPTIONS = [
  "Your handle is your unique identity on Collabify.",
  "Tell brands where you create and what topics you cover.",
  "Help brands understand who your audience is.",
  "Set your deal rates so brands know what to expect.",
  "Connect your Pillar media kit for verified stats.",
  "Protect your brand by setting categories you won't promote.",
];

// ─── Types ────────────────────────────────────────────────────────────────────

type WizardData = {
  displayName: string;
  handle: string;
  bio: string;
  platforms: string[];
  nicheTags: string[];
  customNiche: string;
  followerCount: string;
  engagementRate: string;
  audienceAgeMin: string;
  audienceAgeMax: string;
  genderMale: string;
  genderFemale: string;
  genderOther: string;
  audienceGeo: string[];
  firstDealRate: string;
  standardRate: string;
  pillarUrl: string;
  exclusions: string[];
  customExclusion: string;
};

type Errors = Record<string, string>;

interface StepProps {
  data: WizardData;
  setData: React.Dispatch<React.SetStateAction<WizardData>>;
  errors: Errors;
}

const INITIAL: WizardData = {
  displayName: "", handle: "", bio: "",
  platforms: [], nicheTags: [], customNiche: "",
  followerCount: "", engagementRate: "",
  audienceAgeMin: "", audienceAgeMax: "",
  genderMale: "", genderFemale: "", genderOther: "",
  audienceGeo: [],
  firstDealRate: "", standardRate: "",
  pillarUrl: "",
  exclusions: [], customExclusion: "",
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function toggle(arr: string[], val: string): string[] {
  return arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val];
}

function dollarsToCents(s: string): number {
  const n = parseFloat(s);
  return isNaN(n) ? 0 : Math.round(n * 100);
}

// ─── Small UI components ──────────────────────────────────────────────────────

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className="mt-1.5 text-xs text-red-500">{msg}</p>;
}

function SectionLabel({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <Label className="mb-2 block text-sm font-medium" style={{ color: NAVY }}>
      {children}
      {required && <span className="ml-0.5 text-red-400">*</span>}
    </Label>
  );
}

function ToggleChip({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-3 py-1.5 text-sm font-medium transition-all duration-150",
        selected
          ? "border-transparent text-white"
          : "border-gray-200 bg-white text-gray-600 hover:border-gray-300",
      )}
      style={selected ? { backgroundColor: NAVY } : {}}
    >
      {label}
    </button>
  );
}

function DollarInput({
  id, value, onChange, placeholder, error,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  error?: string;
}) {
  return (
    <div>
      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-gray-400">
          $
        </span>
        <Input
          id={id}
          type="number"
          min="0"
          step="0.01"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder ?? "0.00"}
          className="h-11 bg-white pl-7 focus-visible:ring-0 focus-visible:border-[#C9A84C]"
        />
      </div>
      <FieldError msg={error} />
    </div>
  );
}

// ─── Validation ───────────────────────────────────────────────────────────────

function validateStep(
  step: number,
  data: WizardData,
  handleAvailable: boolean | undefined,
  handleFetching: boolean,
): Errors {
  const e: Errors = {};

  if (step === 0) {
    if (!data.displayName.trim()) e.displayName = "Display name is required.";
    else if (data.displayName.length > 60) e.displayName = "Max 60 characters.";

    if (!data.handle.trim()) {
      e.handle = "Handle is required.";
    } else if (data.handle.length < 2) {
      e.handle = "At least 2 characters.";
    } else if (data.handle.length > 30) {
      e.handle = "Max 30 characters.";
    } else if (!/^[a-z0-9_]+$/.test(data.handle)) {
      e.handle = "Only lowercase letters, numbers, and underscores.";
    } else if (handleFetching) {
      e.handle = "Checking availability…";
    } else if (handleAvailable === false) {
      e.handle = "This handle is already taken.";
    }

    if (data.bio.length > 500) e.bio = "Max 500 characters.";
  }

  if (step === 1) {
    if (data.platforms.length === 0) e.platforms = "Select at least one platform.";
    if (data.nicheTags.length === 0) e.nicheTags = "Select at least one niche tag.";
  }

  if (step === 2) {
    if (!data.followerCount) {
      e.followerCount = "Follower count is required.";
    } else if (parseInt(data.followerCount) < 0) {
      e.followerCount = "Must be 0 or greater.";
    }

    if (!data.engagementRate) {
      e.engagementRate = "Engagement rate is required.";
    } else {
      const er = parseFloat(data.engagementRate);
      if (isNaN(er) || er < 0 || er > 100) e.engagementRate = "Must be between 0 and 100.";
    }

    if (data.audienceAgeMin && data.audienceAgeMax) {
      if (parseInt(data.audienceAgeMin) >= parseInt(data.audienceAgeMax))
        e.audienceAgeMax = "Max must be greater than min.";
    }

    const anyGender = data.genderMale || data.genderFemale || data.genderOther;
    if (anyGender) {
      const sum =
        parseFloat(data.genderMale || "0") +
        parseFloat(data.genderFemale || "0") +
        parseFloat(data.genderOther || "0");
      if (Math.abs(sum - 100) > 0.5) e.audienceGender = "Gender percentages must sum to 100%.";
    }
  }

  if (step === 3) {
    if (!data.firstDealRate) e.firstDealRate = "First deal rate is required.";
    else if (parseFloat(data.firstDealRate) <= 0) e.firstDealRate = "Must be greater than $0.";

    if (!data.standardRate) e.standardRate = "Standard rate is required.";
    else if (parseFloat(data.standardRate) <= 0) e.standardRate = "Must be greater than $0.";
  }

  if (step === 4) {
    if (data.pillarUrl && !/^https?:\/\/.+/.test(data.pillarUrl))
      e.pillarUrl = "Enter a valid URL starting with https://";
  }

  return e;
}

// ─── Step 1 — Basic Info ──────────────────────────────────────────────────────

function Step1({
  data, setData, errors, handleFetching, handleAvailable,
}: StepProps & { handleFetching: boolean; handleAvailable: boolean | undefined }) {
  return (
    <div className="space-y-5">
      <div>
        <SectionLabel required>Display name</SectionLabel>
        <Input
          value={data.displayName}
          onChange={e => setData(d => ({ ...d, displayName: e.target.value }))}
          placeholder="Your name or brand name"
          className="h-11 bg-white focus-visible:ring-0 focus-visible:border-[#C9A84C]"
          maxLength={60}
        />
        <FieldError msg={errors.displayName} />
      </div>

      <div>
        <SectionLabel required>Handle</SectionLabel>
        <div className="relative">
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-gray-400">
            @
          </span>
          <Input
            value={data.handle}
            onChange={e =>
              setData(d => ({
                ...d,
                handle: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""),
              }))
            }
            placeholder="yourhandle"
            className="h-11 bg-white pl-7 focus-visible:ring-0 focus-visible:border-[#C9A84C]"
            maxLength={30}
          />
          {data.handle.length >= 2 && /^[a-z0-9_]+$/.test(data.handle) && (
            <span
              className={cn(
                "absolute inset-y-0 right-3 flex items-center text-xs font-medium",
                handleFetching
                  ? "text-gray-400"
                  : handleAvailable === true
                  ? "text-emerald-600"
                  : handleAvailable === false
                  ? "text-red-500"
                  : "text-gray-400",
              )}
            >
              {handleFetching
                ? "Checking…"
                : handleAvailable === true
                ? "✓ Available"
                : handleAvailable === false
                ? "✗ Taken"
                : ""}
            </span>
          )}
        </div>
        <p className="mt-1 text-xs text-gray-400">
          Lowercase letters, numbers, and underscores only.
        </p>
        <FieldError msg={errors.handle} />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <SectionLabel>Bio</SectionLabel>
          <span className="text-xs text-gray-400">{data.bio.length}/500</span>
        </div>
        <textarea
          value={data.bio}
          onChange={e => setData(d => ({ ...d, bio: e.target.value }))}
          placeholder="Tell brands a little about yourself and your content…"
          rows={4}
          maxLength={500}
          className="w-full rounded-md border border-input bg-white px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-[#C9A84C] resize-none"
        />
        <FieldError msg={errors.bio} />
      </div>
    </div>
  );
}

// ─── Step 2 — Platforms & Niche ───────────────────────────────────────────────

function Step2({ data, setData, errors }: StepProps) {
  const addCustomNiche = useCallback(() => {
    const tags = data.customNiche
      .split(",")
      .map(s => s.trim())
      .filter(Boolean);
    if (tags.length === 0) return;
    setData(d => ({
      ...d,
      nicheTags: [...new Set([...d.nicheTags, ...tags])],
      customNiche: "",
    }));
  }, [data.customNiche]);

  return (
    <div className="space-y-6">
      <div>
        <SectionLabel required>Platforms</SectionLabel>
        <div className="flex flex-wrap gap-2">
          {PLATFORMS.map(p => (
            <ToggleChip
              key={p}
              label={p}
              selected={data.platforms.includes(p)}
              onClick={() => setData(d => ({ ...d, platforms: toggle(d.platforms, p) }))}
            />
          ))}
        </div>
        <FieldError msg={errors.platforms} />
      </div>

      <div>
        <SectionLabel required>Niche tags</SectionLabel>
        <div className="flex flex-wrap gap-2">
          {NICHE_TAGS.map(tag => (
            <ToggleChip
              key={tag}
              label={tag}
              selected={data.nicheTags.includes(tag)}
              onClick={() => setData(d => ({ ...d, nicheTags: toggle(d.nicheTags, tag) }))}
            />
          ))}
        </div>
        <FieldError msg={errors.nicheTags} />
      </div>

      <div>
        <SectionLabel>Custom niche tags</SectionLabel>
        <div className="flex gap-2">
          <Input
            value={data.customNiche}
            onChange={e => setData(d => ({ ...d, customNiche: e.target.value }))}
            onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addCustomNiche())}
            placeholder="Skincare Tips, Finance Bro, …  (comma-separated)"
            className="h-10 flex-1 bg-white focus-visible:ring-0 focus-visible:border-[#C9A84C]"
          />
          <Button type="button" variant="outline" size="sm" onClick={addCustomNiche}
            className="h-10 px-4">
            Add
          </Button>
        </div>
        {data.nicheTags.some(t => !NICHE_TAGS.includes(t)) && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {data.nicheTags
              .filter(t => !NICHE_TAGS.includes(t))
              .map(t => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-700"
                >
                  {t}
                  <button
                    type="button"
                    onClick={() => setData(d => ({ ...d, nicheTags: d.nicheTags.filter(v => v !== t) }))}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ×
                  </button>
                </span>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Step 3 — Audience Data ───────────────────────────────────────────────────

function Step3({ data, setData, errors }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <SectionLabel required>Total followers</SectionLabel>
          <Input
            type="number"
            min="0"
            value={data.followerCount}
            onChange={e => setData(d => ({ ...d, followerCount: e.target.value }))}
            placeholder="125000"
            className="h-11 bg-white focus-visible:ring-0 focus-visible:border-[#C9A84C]"
          />
          <FieldError msg={errors.followerCount} />
        </div>

        <div>
          <SectionLabel required>Engagement rate (%)</SectionLabel>
          <Input
            type="number"
            min="0"
            max="100"
            step="0.1"
            value={data.engagementRate}
            onChange={e => setData(d => ({ ...d, engagementRate: e.target.value }))}
            placeholder="3.5"
            className="h-11 bg-white focus-visible:ring-0 focus-visible:border-[#C9A84C]"
          />
          <FieldError msg={errors.engagementRate} />
        </div>
      </div>

      <div>
        <SectionLabel>Audience age range</SectionLabel>
        <div className="flex items-center gap-3">
          <Input
            type="number"
            min="13"
            max="65"
            value={data.audienceAgeMin}
            onChange={e => setData(d => ({ ...d, audienceAgeMin: e.target.value }))}
            placeholder="18"
            className="h-11 w-24 bg-white focus-visible:ring-0 focus-visible:border-[#C9A84C]"
          />
          <span className="text-sm text-gray-400">to</span>
          <Input
            type="number"
            min="13"
            max="65"
            value={data.audienceAgeMax}
            onChange={e => setData(d => ({ ...d, audienceAgeMax: e.target.value }))}
            placeholder="34"
            className="h-11 w-24 bg-white focus-visible:ring-0 focus-visible:border-[#C9A84C]"
          />
        </div>
        <FieldError msg={errors.audienceAgeMax} />
      </div>

      <div>
        <SectionLabel>Gender split (%)</SectionLabel>
        <div className="flex items-center gap-3">
          {(
            [
              { key: "genderMale", label: "Male" },
              { key: "genderFemale", label: "Female" },
              { key: "genderOther", label: "Other" },
            ] as const
          ).map(({ key, label }) => (
            <div key={key} className="flex-1">
              <p className="mb-1 text-xs text-gray-500">{label}</p>
              <Input
                type="number"
                min="0"
                max="100"
                value={data[key]}
                onChange={e => setData(d => ({ ...d, [key]: e.target.value } as WizardData))}
                placeholder="0"
                className="h-11 bg-white focus-visible:ring-0 focus-visible:border-[#C9A84C]"
              />
            </div>
          ))}
        </div>
        <FieldError msg={errors.audienceGender} />
      </div>

      <div>
        <SectionLabel>Audience geography</SectionLabel>
        <div className="flex flex-wrap gap-2">
          {GEO_OPTIONS.map(geo => (
            <ToggleChip
              key={geo}
              label={geo}
              selected={data.audienceGeo.includes(geo)}
              onClick={() => setData(d => ({ ...d, audienceGeo: toggle(d.audienceGeo, geo) }))}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Step 4 — Rates ───────────────────────────────────────────────────────────

function Step4({ data, setData, errors }: StepProps) {
  return (
    <div className="space-y-5">
      <p className="text-sm text-gray-500">
        Rates are shown to brands when they review your profile. You can always update these later.
      </p>

      <div>
        <SectionLabel required>First deal rate</SectionLabel>
        <p className="mb-2 text-xs text-gray-400">
          A discounted rate for first-time brand partnerships.
        </p>
        <DollarInput
          id="firstDealRate"
          value={data.firstDealRate}
          onChange={v => setData(d => ({ ...d, firstDealRate: v }))}
          placeholder="250.00"
          error={errors.firstDealRate}
        />
      </div>

      <div>
        <SectionLabel required>Standard rate</SectionLabel>
        <p className="mb-2 text-xs text-gray-400">Your regular per-post or per-campaign rate.</p>
        <DollarInput
          id="standardRate"
          value={data.standardRate}
          onChange={v => setData(d => ({ ...d, standardRate: v }))}
          placeholder="500.00"
          error={errors.standardRate}
        />
      </div>
    </div>
  );
}

// ─── Step 5 — Pillar Media Kit ────────────────────────────────────────────────

function Step5({ data, setData, errors }: StepProps) {
  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3.5">
        <p className="text-sm font-medium text-amber-800">Auto-import verified stats</p>
        <p className="mt-1 text-sm text-amber-700">
          Paste your Pillar link to auto-import verified stats. Your profile will refresh
          automatically.
        </p>
      </div>

      <div>
        <SectionLabel>Pillar media kit URL</SectionLabel>
        <Input
          type="url"
          value={data.pillarUrl}
          onChange={e => setData(d => ({ ...d, pillarUrl: e.target.value }))}
          placeholder="https://pillar.io/yourhandle/mediakit"
          className="h-11 bg-white focus-visible:ring-0 focus-visible:border-[#C9A84C]"
        />
        <p className="mt-1.5 text-xs text-gray-400">Optional — you can add this later.</p>
        <FieldError msg={errors.pillarUrl} />
      </div>
    </div>
  );
}

// ─── Step 6 — Exclusions ─────────────────────────────────────────────────────

function Step6({ data, setData, errors: _ }: StepProps) {
  const addCustom = useCallback(() => {
    const items = data.customExclusion
      .split(",")
      .map(s => s.trim())
      .filter(Boolean);
    if (items.length === 0) return;
    setData(d => ({
      ...d,
      exclusions: [...new Set([...d.exclusions, ...items])],
      customExclusion: "",
    }));
  }, [data.customExclusion]);

  return (
    <div className="space-y-5">
      <p className="text-sm text-gray-500">
        These categories will never appear in brand match suggestions for you.
      </p>

      <div>
        <SectionLabel>Hard exclusions</SectionLabel>
        <div className="flex flex-wrap gap-2">
          {HARD_EXCLUSIONS.map(excl => (
            <ToggleChip
              key={excl}
              label={excl}
              selected={data.exclusions.includes(excl)}
              onClick={() => setData(d => ({ ...d, exclusions: toggle(d.exclusions, excl) }))}
            />
          ))}
        </div>
      </div>

      <div>
        <SectionLabel>Additional exclusions</SectionLabel>
        <div className="flex gap-2">
          <Input
            value={data.customExclusion}
            onChange={e => setData(d => ({ ...d, customExclusion: e.target.value }))}
            onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addCustom())}
            placeholder="e.g. Diet Pills, Energy Drinks  (comma-separated)"
            className="h-10 flex-1 bg-white focus-visible:ring-0 focus-visible:border-[#C9A84C]"
          />
          <Button type="button" variant="outline" size="sm" onClick={addCustom}
            className="h-10 px-4">
            Add
          </Button>
        </div>
        {data.exclusions.some(e => !HARD_EXCLUSIONS.includes(e)) && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {data.exclusions
              .filter(e => !HARD_EXCLUSIONS.includes(e))
              .map(e => (
                <span
                  key={e}
                  className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-700"
                >
                  {e}
                  <button
                    type="button"
                    onClick={() =>
                      setData(d => ({ ...d, exclusions: d.exclusions.filter(v => v !== e) }))
                    }
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ×
                  </button>
                </span>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main wizard ──────────────────────────────────────────────────────────────

export function CreatorOnboardingWizard() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<WizardData>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [debouncedHandle, setDebouncedHandle] = useState("");

  const me = trpc.users.me.useQuery();
  const handleCheck = trpc.profiles.checkHandle.useQuery(
    { handle: debouncedHandle },
    {
      enabled: debouncedHandle.length >= 2 && /^[a-z0-9_]+$/.test(debouncedHandle),
      retry: false,
      staleTime: 30_000,
    },
  );
  const createCreator = trpc.profiles.createCreator.useMutation();
  const pillarScrape = trpc.pillar.scrape.useMutation();

  // Auto-suggest handle from email on first load
  useEffect(() => {
    if (me.data?.email && !data.handle) {
      const suggested = me.data.email
        .split("@")[0]!
        .toLowerCase()
        .replace(/[^a-z0-9_]/g, "_")
        .slice(0, 30);
      setData(d => ({ ...d, handle: suggested }));
    }
  }, [me.data?.email]);

  // Debounce handle check
  useEffect(() => {
    const t = setTimeout(() => setDebouncedHandle(data.handle), 600);
    return () => clearTimeout(t);
  }, [data.handle]);

  async function handleNext() {
    const errs = validateStep(step, data, handleCheck.data?.available, handleCheck.isFetching);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});

    if (step < TOTAL_STEPS - 1) {
      setStep(s => s + 1);
      return;
    }

    // Final submit
    try {
      const allNicheTags = [
        ...data.nicheTags,
        ...data.customNiche.split(",").map(s => s.trim()).filter(Boolean),
      ];
      const allExclusions = [
        ...data.exclusions,
        ...data.customExclusion.split(",").map(s => s.trim()).filter(Boolean),
      ];
      const genderProvided = data.genderMale || data.genderFemale || data.genderOther;

      const profile = await createCreator.mutateAsync({
        displayName: data.displayName,
        handle: data.handle,
        bio: data.bio || undefined,
        platforms: data.platforms,
        nicheTags: allNicheTags,
        followerCount: parseInt(data.followerCount) || 0,
        engagementRate: parseFloat(data.engagementRate) || 0,
        audienceAgeMin: data.audienceAgeMin ? parseInt(data.audienceAgeMin) : undefined,
        audienceAgeMax: data.audienceAgeMax ? parseInt(data.audienceAgeMax) : undefined,
        audienceGender: genderProvided
          ? {
              male: parseFloat(data.genderMale) || 0,
              female: parseFloat(data.genderFemale) || 0,
              other: parseFloat(data.genderOther) || 0,
            }
          : undefined,
        audienceGeo: data.audienceGeo,
        firstDealRateCents: dollarsToCents(data.firstDealRate),
        standardRateCents: dollarsToCents(data.standardRate),
        pillarUrl: data.pillarUrl || null,
        exclusions: allExclusions,
      });

      if (data.pillarUrl && profile.id) {
        await pillarScrape
          .mutateAsync({ profileId: profile.id, url: data.pillarUrl })
          .catch(() => {});
      }

      router.push("/dashboard");
    } catch (err: unknown) {
      setErrors({ _form: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  const progress = ((step + 1) / TOTAL_STEPS) * 100;

  return (
    <div className="min-h-screen bg-[#F8F9FC] px-4 py-10">
      <div className="mx-auto max-w-lg">
        {/* Brand */}
        <div className="mb-8 text-center">
          <span className="font-display text-2xl font-bold" style={{ color: NAVY }}>
            collabify
          </span>
        </div>

        {/* Progress bar */}
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-gray-500">
              Step {step + 1} of {TOTAL_STEPS}
            </span>
            <span className="text-xs font-semibold" style={{ color: GOLD }}>
              {Math.round(progress)}%
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%`, backgroundColor: GOLD }}
            />
          </div>
        </div>

        {/* Card */}
        <Card className="border-gray-100 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-xl font-semibold" style={{ color: NAVY }}>
              {STEP_TITLES[step]}
            </CardTitle>
            <CardDescription className="text-sm">{STEP_DESCRIPTIONS[step]}</CardDescription>
          </CardHeader>

          <CardContent className="space-y-1 pt-4">
            {errors._form && (
              <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {errors._form}
              </div>
            )}

            {step === 0 && (
              <Step1
                data={data}
                setData={setData}
                errors={errors}
                handleFetching={handleCheck.isFetching}
                handleAvailable={handleCheck.data?.available}
              />
            )}
            {step === 1 && <Step2 data={data} setData={setData} errors={errors} />}
            {step === 2 && <Step3 data={data} setData={setData} errors={errors} />}
            {step === 3 && <Step4 data={data} setData={setData} errors={errors} />}
            {step === 4 && <Step5 data={data} setData={setData} errors={errors} />}
            {step === 5 && <Step6 data={data} setData={setData} errors={errors} />}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="mt-4 flex items-center justify-between">
          <Button
            type="button"
            variant="ghost"
            disabled={step === 0}
            onClick={() => {
              setErrors({});
              setStep(s => s - 1);
            }}
            className="text-gray-500"
          >
            ← Back
          </Button>

          <Button
            type="button"
            loading={createCreator.isPending}
            onClick={handleNext}
            className="px-8 text-white"
            style={{ backgroundColor: NAVY }}
          >
            {step === TOTAL_STEPS - 1 ? "Complete Setup" : "Next →"}
          </Button>
        </div>
      </div>
    </div>
  );
}
