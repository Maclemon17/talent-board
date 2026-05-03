"use client";

import { useApplicationForm } from "@/hooks/useApplicationForm";
import { FormField } from "./FormField";

const ROLES = [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "UI/UX Designer",
    "Product Manager",
    "DevOps Engineer",
    "Data Scientist",
    "QA Engineer",
];

interface ApplicationFormProps {
    onSuccess?: () => void;
}

export function ApplicationForm({ onSuccess }: ApplicationFormProps) {
    const {
        formData,
        errors,
        submitState,
        submitError,
        setField,
        touchField,
        submit,
        reset,
    } = useApplicationForm(onSuccess);

    /* ── Success screen ──────────────────────────────────────────────────────── */
    if (submitState === "success") {
        return (
            <div className="flex flex-col items-center gap-5 py-12 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-4xl">
                    ✓
                </div>
                <div className="flex flex-col gap-1">
                    <h3 className="text-lg font-semibold text-neutral-900">
                        Application submitted!
                    </h3>
                    <p className="text-sm text-neutral-500">
                        We'll review your application and be in touch soon.
                    </p>
                </div>
                <button
                    onClick={reset}
                    className="rounded-xl border border-neutral-200 px-5 py-2.5 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50"
                >
                    Submit another application
                </button>
            </div>
        );
    }

    const isLoading = submitState === "loading";

    /* ── Form ────────────────────────────────────────────────────────────────── */
    return (
        <form onSubmit={submit} noValidate className="flex flex-col gap-5">
            {/* Row: Full name + Email */}
            <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                    label="Full name"
                    required
                    type="text"
                    placeholder="Elijah Tosin "
                    value={formData.fullName}
                    onChange={(e) => setField("fullName", e.target.value)}
                    onBlur={() => touchField("fullName")}
                    error={errors.fullName}
                    disabled={isLoading}
                    autoComplete="name"
                />
                <FormField
                    label="Email address"
                    required
                    type="email"
                    placeholder="adegokeelijahtosin@gmail.com"
                    value={formData.email}
                    onChange={(e) => setField("email", e.target.value)}
                    onBlur={() => touchField("email")}
                    error={errors.email}
                    disabled={isLoading}
                    autoComplete="email"
                />
            </div>

            {/* Row: Phone + Experience */}
            <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                    label="Phone number"
                    required
                    type="tel"
                    placeholder="+234 903 645 5626"
                    value={formData.phone}
                    onChange={(e) => setField("phone", e.target.value)}
                    onBlur={() => touchField("phone")}
                    error={errors.phone}
                    disabled={isLoading}
                    autoComplete="tel"
                />
                <FormField
                    label="Years of experience"
                    required
                    type="number"
                    min="0"
                    max="15"
                    placeholder="3"
                    value={formData.experience}
                    onChange={(e) => setField("experience", e.target.value)}
                    onBlur={() => touchField("experience")}
                    error={errors.experience}
                    disabled={isLoading}
                />
            </div>

            {/* Role select */}
            <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    Role applying for <span className="text-rose-400">*</span>
                </label>
                <select
                    value={formData.role}
                    onChange={(e) => setField("role", e.target.value)}
                    onBlur={() => touchField("role")}
                    disabled={isLoading}
                    className={[
                        "w-full rounded-xl border bg-white px-4 py-3 text-sm",
                        "text-neutral-900 outline-none transition-all duration-150",
                        "focus:ring-2 focus:ring-offset-0",
                        errors.role
                            ? "border-rose-400 focus:border-rose-400 focus:ring-rose-100"
                            : "border-neutral-200 focus:border-neutral-400 focus:ring-neutral-100",
                    ].join(" ")}
                >
                    <option value="" disabled>
                        Select a role…
                    </option>
                    {ROLES.map((r) => (
                        <option key={r} value={r}>
                            {r}
                        </option>
                    ))}
                </select>
                {errors.role && (
                    <p className="flex items-center gap-1 text-xs text-rose-500">
                        <span aria-hidden>⚠</span> {errors.role}
                    </p>
                )}
            </div>

            {/* Portfolio URL */}
            <FormField
                label="Portfolio / GitHub URL"
                type="url"
                placeholder="https://github.com/Maclemon17"
                value={formData.portfolioUrl}
                onChange={(e) => setField("portfolioUrl", e.target.value)}
                error={(errors as Record<string, string>).portfolioUrl}
                disabled={isLoading}
                hint="Optional — helps us review your work"
            />

            {/* Cover letter */}
            <FormField
                as="textarea"
                label="Cover letter"
                required
                rows={6}
                placeholder="Tell us about yourself, why you're a great fit, and what excites you about this role…"
                value={formData.coverLetter}
                onChange={(e) => setField("coverLetter", e.target.value)}
                onBlur={() => touchField("coverLetter")}
                error={errors.coverLetter}
                disabled={isLoading}
                hint={`${formData.coverLetter.length} / 50 characters minimum`}
            />

            {/* API error */}
            {submitState === "error" && submitError && (
                <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3">
                    <span className="mt-0.5 text-sm text-rose-500" aria-hidden>⚠</span>
                    <p className="text-sm text-rose-700">{submitError}</p>
                </div>
            )}

            {/* Submit */}
            <button
                type="submit"
                disabled={isLoading}
                className={[
                    "flex items-center justify-center gap-2 rounded-xl px-6 py-3.5",
                    "text-sm font-semibold text-white transition-all duration-150",
                    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500",
                    isLoading
                        ? "cursor-not-allowed bg-violet-400"
                        : "bg-violet-600 hover:bg-violet-700 active:scale-[0.99]",
                ].join(" ")}
            >
                {isLoading ? (
                    <>
                        <span
                            className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
                            aria-hidden="true"
                        />
                        Submitting…
                    </>
                ) : (
                    "Submit application"
                )}
            </button>
        </form>
    );
}
