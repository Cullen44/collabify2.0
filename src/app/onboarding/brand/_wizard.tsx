"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { trpc } from "@/lib/trpc";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

// ─── Brand tokens ─────────────────────────────────────────────────────────────

const NAVY = "#111755";
const GOLD = "#C9A84C";
const TOTAL_STEPS = 5;

// ─── Constants ────────────────────────────────────────────────────────────────

const INDUSTRIES = [
  "Beauty & Personal Care",
  "Fashion & Apparel",
  "Food & Beverage",
  "Health & Wellness",
  "Technology & Software",
  "Finance & Banking",
  "Travel & Hospitality",
  "Automotive",
  "Home & Garden",
  "Entertainment & Media",
  "Sports & Fitness",
  "Education",
  "Retail & E-Commerce",
  "Non-Profit & Social Cause",
  "Luxury & Premium",
  "Gaming",
  "Parenting & Family",
  "Sustainability & Environment",
  "Real Estate",
  "B2B Services",
];

const PLATFORMS = [
  "YouTube",
  "Instagram",
  "TikTok",
  "Podcast",
  "LinkedIn",
  "Twitch",
];

const TARGET_GENDER_OPTIONS = [
  "Any",
  "Mostly Male",
  "Mostly Female",
  "Balanced",
];

const GEO_OPTIONS = [
  "United States", "United Kingdom", "Canada", "Australia", "Germany",
  "France", "Brazil", "India", "Mexico", "Spain", "Italy", "Netherlands",
  "Sweden", "Japan", "South Korea", "Singapore", "UAE", "South Africa",
  "Nigeria", "Philippines", "Indonesia", "Argentina",
];

const BRAND_EXCLUSIONS = [
  "Political Commentary",
  "Conspiracy/Misinformation",
  "Competing Products Active",
  "Adult Content Creators",
];

const STEP_TITLES = [
  "Brand Info",
  "Target Audience",
  "Platform Preferences",
  "Budget Range",
  "Exclusions",
];

const STEP_DESCRIPTIONS = [
  "Tell creators who you are and what you represent.",
  "Define the audience you're trying to reach.",
  "Select the platforms where you want to run campaigns.",
  "Set your campaign budget and creator quality threshold.",
  "Exclude creator categories that don't fit your brand.",
];

// ─── Types ────────────────────────────────────────────────────────────────────

type WizardData = {
  brandName: string;
  website: string;
  industry: string;
  description: string;
  logoFile: File | null;
  logoPreviewUrl: string;
  targetAgeMin: string;
  targetAgeMax: string;
  targetGender: string;
  targetGeo: string[];
  preferredChannels: string[];
  budgetMin: string;
  budgetMax: string;
  minEngagementRate: string;
  exclusions: string[];
  customExclusion: string;
};

type Errors = Record<string, string>;

const INITIAL: WizardData = {
  brandName: "",
  website: "",
  industry: "",
  description: "",
  logoFile: null,
  logoPreviewUrl: "",
  targetAgeMin: "",
  targetAgeMax: "",
  targetGender: "Any",
  targetGeo: [],
  preferredChannels: [],
  budgetMin: "",
  budgetMax: "",
  minEngagementRate: "",
  exclusions: [],
  customExclusion: "",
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
          step="1"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder ?? "0"}
          className="h-11 bg-white pl-7 focus-visible:ring-0 focus-visible:border-[#C9A84C]"
        />
      </div>
      <FieldError msg={error} />
    </div>
  );
}

// ─── Validation ───────────────────────────────────────────────────────────────

function validateStep(step: number, data: WizardData): Errors {
  const e: Errors = {};

  if (step === 0) {
    if (!data.brandName.trim()) e.brandName = "Brand name is required.";
    else if (data.brandName.length > 100) e.brandName = "Max 100 characters.";

    if (data.website && !/^https?:\/\/.+/.test(data.website))
      e.website = "Enter a valid URL starting with https://";

    if (!data.industry) e.industry = "Please select an industry.";

    if (data.description.length > 1000) e.description = "Max 1,000 characters.";
  }

  if (step === 1) {
    if (data.targetAgeMin && data.targetAgeMax) {
      if (parseInt(data.targetAgeMin) >= parseInt(data.targetAgeMax))
        e.targetAgeMax = "Max age must be greater than min.";
    }
  }

  if (step === 2) {
    if (data.preferredChannels.length === 0)
      e.preferredChannels = "Select at least one platform.";
  }

  if (step === 3) {
    if (!data.budgetMin) {
      e.budgetMin = "Minimum budget is required.";
    } else if (parseFloat(data.budgetMin) < 0) {
      e.budgetMin = "Must be $0 or greater.";
    }

    if (!data.budgetMax) {
      e.budgetMax = "Maximum budget is required.";
    } else if (parseFloat(data.budgetMax) <= 0) {
      e.budgetMax = "Must be greater than $0.";
    } else if (data.budgetMin && parseFloat(data.budgetMax) < parseFloat(data.budgetMin)) {
      e.budgetMax = "Max must be greater than or equal to min.";
    }

    if (data.minEngagementRate) {
      const er = parseFloat(data.minEngagementRate);
      if (isNaN(er) || er < 0 || er > 100)
        e.minEngagementRate = "Must be between 0 and 100.";
    }
  }

  return e;
}

// ─── Step 1 — Brand Info ──────────────────────────────────────────────────────

function Step1({ data, setData, errors }: {
  data: WizardData;
  setData: React.Dispatch<React.SetStateAction<WizardData>>;
  errors: Errors;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setData(d => ({ ...d, logoFile: file, logoPreviewUrl: previewUrl }));
  }

  function removeLogo() {
    if (data.logoPreviewUrl) URL.revokeObjectURL(data.logoPreviewUrl);
    setData(d => ({ ...d, logoFile: null, logoPreviewUrl: "" }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  return (
    <div className="space-y-5">
      <div>
        <SectionLabel required>Brand name</SectionLabel>
        <Input
          value={data.brandName}
          onChange={e => setData(d => ({ ...d, brandName: e.target.value }))}
          placeholder="Acme Corp"
          className="h-11 bg-white focus-visible:ring-0 focus-visible:border-[#C9A84C]"
          maxLength={100}
        />
        <FieldError msg={errors.brandName} />
      </div>

      <div>
        <SectionLabel>Website</SectionLabel>
        <Input
          type="url"
          value={data.website}
          onChange={e => setData(d => ({ ...d, website: e.target.value }))}
          placeholder="https://acmecorp.com"
          className="h-11 bg-white focus-visible:ring-0 focus-visible:border-[#C9A84C]"
        />
        <FieldError msg={errors.website} />
      </div>

      <div>
        <SectionLabel required>Industry</SectionLabel>
        <select
          value={data.industry}
          onChange={e => setData(d => ({ ...d, industry: e.target.value }))}
          className="h-11 w-full rounded-md border border-input bg-white px-3 text-sm focus:outline-none focus:border-[#C9A84C]"
        >
          <option value="">Select your industry…</option>
          {INDUSTRIES.map(ind => (
            <option key={ind} value={ind}>{ind}</option>
          ))}
        </select>
        <FieldError msg={errors.industry} />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <SectionLabel>Description</SectionLabel>
          <span className="text-xs text-gray-400">{data.description.length}/1000</span>
        </div>
        <textarea
          value={data.description}
          onChange={e => setData(d => ({ ...d, description: e.target.value }))}
          placeholder="Tell creators what your brand is about, your values, and what kinds of partnerships you're looking for…"
          rows={4}
          maxLength={1000}
          className="w-full rounded-md border border-input bg-white px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-[#C9A84C] resize-none"
        />
        <FieldError msg={errors.description} />
      </div>

      <div>
        <SectionLabel>Logo</SectionLabel>
        {data.logoPreviewUrl ? (
          <div className="flex items-center gap-4">
            <img
              src={data.logoPreviewUrl}
              alt="Logo preview"
              className="h-16 w-16 rounded-lg object-cover border border-gray-200"
            />
            <div className="space-y-1">
              <p className="text-sm text-gray-600">{data.logoFile?.name}</p>
              <button
                type="button"
                onClick={removeLogo}
                className="text-xs text-red-500 hover:text-red-600"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex h-24 w-full items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-white text-sm text-gray-400 transition-colors hover:border-gray-300 hover:text-gray-500"
          >
            <span>Click to upload logo (PNG, JPG, SVG)</span>
          </button>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/svg+xml,image/webp"
          className="hidden"
          onChange={handleFileChange}
        />
        <p className="mt-1.5 text-xs text-gray-400">Optional — max 5 MB.</p>
      </div>
    </div>
  );
}

// ─── Step 2 — Target Audience ─────────────────────────────────────────────────

function Step2({ data, setData, errors }: {
  data: WizardData;
  setData: React.Dispatch<React.SetStateAction<WizardData>>;
  errors: Errors;
}) {
  return (
    <div className="space-y-6">
      <div>
        <SectionLabel>Target age range</SectionLabel>
        <div className="flex items-center gap-3">
          <Input
            type="number"
            min="13"
            max="65"
            value={data.targetAgeMin}
            onChange={e => setData(d => ({ ...d, targetAgeMin: e.target.value }))}
            placeholder="18"
            className="h-11 w-24 bg-white focus-visible:ring-0 focus-visible:border-[#C9A84C]"
          />
          <span className="text-sm text-gray-400">to</span>
          <Input
            type="number"
            min="13"
            max="65"
            value={data.targetAgeMax}
            onChange={e => setData(d => ({ ...d, targetAgeMax: e.target.value }))}
            placeholder="34"
            className="h-11 w-24 bg-white focus-visible:ring-0 focus-visible:border-[#C9A84C]"
          />
        </div>
        <FieldError msg={errors.targetAgeMax} />
      </div>

      <div>
        <SectionLabel>Target gender</SectionLabel>
        <div className="flex flex-wrap gap-2">
          {TARGET_GENDER_OPTIONS.map(g => (
            <ToggleChip
              key={g}
              label={g}
              selected={data.targetGender === g}
              onClick={() => setData(d => ({ ...d, targetGender: g }))}
            />
          ))}
        </div>
      </div>

      <div>
        <SectionLabel>Target geography</SectionLabel>
        <div className="flex flex-wrap gap-2">
          {GEO_OPTIONS.map(geo => (
            <ToggleChip
              key={geo}
              label={geo}
              selected={data.targetGeo.includes(geo)}
              onClick={() => setData(d => ({ ...d, targetGeo: toggle(d.targetGeo, geo) }))}
            />
          ))}
        </div>
        <p className="mt-2 text-xs text-gray-400">Leave empty to target all regions.</p>
      </div>
    </div>
  );
}

// ─── Step 3 — Platform Preferences ───────────────────────────────────────────

function Step3({ data, setData, errors }: {
  data: WizardData;
  setData: React.Dispatch<React.SetStateAction<WizardData>>;
  errors: Errors;
}) {
  return (
    <div className="space-y-5">
      <p className="text-sm text-gray-500">
        Choose the platforms where you want to run creator campaigns. This helps us surface
        creators that are active on your preferred channels.
      </p>

      <div>
        <SectionLabel required>Platforms</SectionLabel>
        <div className="flex flex-wrap gap-2">
          {PLATFORMS.map(p => (
            <ToggleChip
              key={p}
              label={p}
              selected={data.preferredChannels.includes(p)}
              onClick={() =>
                setData(d => ({ ...d, preferredChannels: toggle(d.preferredChannels, p) }))
              }
            />
          ))}
        </div>
        <FieldError msg={errors.preferredChannels} />
      </div>
    </div>
  );
}

// ─── Step 4 — Budget Range ────────────────────────────────────────────────────

function Step4({ data, setData, errors }: {
  data: WizardData;
  setData: React.Dispatch<React.SetStateAction<WizardData>>;
  errors: Errors;
}) {
  return (
    <div className="space-y-5">
      <p className="text-sm text-gray-500">
        Set your per-campaign budget range and the minimum engagement rate you expect from
        creators. These filters shape your match results.
      </p>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <SectionLabel required>Minimum budget</SectionLabel>
          <DollarInput
            id="budgetMin"
            value={data.budgetMin}
            onChange={v => setData(d => ({ ...d, budgetMin: v }))}
            placeholder="500"
            error={errors.budgetMin}
          />
        </div>

        <div>
          <SectionLabel required>Maximum budget</SectionLabel>
          <DollarInput
            id="budgetMax"
            value={data.budgetMax}
            onChange={v => setData(d => ({ ...d, budgetMax: v }))}
            placeholder="5000"
            error={errors.budgetMax}
          />
        </div>
      </div>

      <div>
        <SectionLabel>Minimum engagement rate (%)</SectionLabel>
        <Input
          type="number"
          min="0"
          max="100"
          step="0.1"
          value={data.minEngagementRate}
          onChange={e => setData(d => ({ ...d, minEngagementRate: e.target.value }))}
          placeholder="2.0"
          className="h-11 bg-white focus-visible:ring-0 focus-visible:border-[#C9A84C]"
        />
        <p className="mt-1.5 text-xs text-gray-400">
          Creators below this threshold won&apos;t appear in your matches. Leave blank for no minimum.
        </p>
        <FieldError msg={errors.minEngagementRate} />
      </div>
    </div>
  );
}

// ─── Step 5 — Exclusions ─────────────────────────────────────────────────────

function Step5({ data, setData }: {
  data: WizardData;
  setData: React.Dispatch<React.SetStateAction<WizardData>>;
}) {
  const addCustom = useCallback(() => {
    const items = data.customExclusion
      .split(",")
      .map(s => s.trim())
      .filter(Boolean);
    if (items.length === 0) return;
    setData(d => ({
      ...d,
      exclusions: Array.from(new Set([...d.exclusions, ...items])),
      customExclusion: "",
    }));
  }, [data.customExclusion]);

  return (
    <div className="space-y-5">
      <p className="text-sm text-gray-500">
        Creators in these categories will be excluded from your match results and campaign
        recommendations.
      </p>

      <div>
        <SectionLabel>Exclude creator types</SectionLabel>
        <div className="flex flex-wrap gap-2">
          {BRAND_EXCLUSIONS.map(excl => (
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
            placeholder="e.g. Extreme Sports, Celebrity Gossip  (comma-separated)"
            className="h-10 flex-1 bg-white focus-visible:ring-0 focus-visible:border-[#C9A84C]"
          />
          <Button type="button" variant="outline" size="sm" onClick={addCustom} className="h-10 px-4">
            Add
          </Button>
        </div>
        {data.exclusions.some(e => !BRAND_EXCLUSIONS.includes(e)) && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {data.exclusions
              .filter(e => !BRAND_EXCLUSIONS.includes(e))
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

export function BrandOnboardingWizard() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<WizardData>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  const me = trpc.users.me.useQuery();
  const createBrand = trpc.profiles.createBrand.useMutation();

  async function uploadLogo(file: File, userId: string): Promise<string> {
    const ext = file.name.split(".").pop() ?? "jpg";
    const path = `${userId}/${Date.now()}.${ext}`;
    const { error } = await supabase.storage
      .from("brand-logos")
      .upload(path, file, { cacheControl: "3600", upsert: true });
    if (error) throw new Error(`Logo upload failed: ${error.message}`);
    const { data: urlData } = supabase.storage.from("brand-logos").getPublicUrl(path);
    return urlData.publicUrl;
  }

  async function handleNext() {
    const errs = validateStep(step, data);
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
    setSubmitting(true);
    try {
      let logoUrl: string | null = null;
      if (data.logoFile && me.data?.id) {
        logoUrl = await uploadLogo(data.logoFile, me.data.id);
      }

      const allExclusions = [
        ...data.exclusions,
        ...data.customExclusion.split(",").map(s => s.trim()).filter(Boolean),
      ];

      await createBrand.mutateAsync({
        companyName: data.brandName,
        website: data.website || undefined,
        industry: data.industry,
        description: data.description || undefined,
        logoUrl: logoUrl ?? undefined,
        targetAgeMin: data.targetAgeMin ? parseInt(data.targetAgeMin) : undefined,
        targetAgeMax: data.targetAgeMax ? parseInt(data.targetAgeMax) : undefined,
        targetGender: data.targetGender || undefined,
        targetGeo: data.targetGeo,
        preferredChannels: data.preferredChannels,
        budgetMinCents: dollarsToCents(data.budgetMin),
        budgetMaxCents: dollarsToCents(data.budgetMax),
        minEngagementRate: data.minEngagementRate ? parseFloat(data.minEngagementRate) : 0,
        exclusions: allExclusions,
      });

      router.push("/dashboard");
    } catch (err: unknown) {
      setErrors({ _form: err instanceof Error ? err.message : "Something went wrong." });
    } finally {
      setSubmitting(false);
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

            {step === 0 && <Step1 data={data} setData={setData} errors={errors} />}
            {step === 1 && <Step2 data={data} setData={setData} errors={errors} />}
            {step === 2 && <Step3 data={data} setData={setData} errors={errors} />}
            {step === 3 && <Step4 data={data} setData={setData} errors={errors} />}
            {step === 4 && <Step5 data={data} setData={setData} />}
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
            loading={submitting}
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
