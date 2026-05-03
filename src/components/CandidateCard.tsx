import type { Candidate } from "@/types";
import { StatusBadge } from "./StatusBadge";

interface CandidateCardProps {
    candidate: Candidate;
}

function getInitials(name: string): string {
    return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}

const AVATAR_COLORS = [
    "bg-violet-100 text-violet-700",
    "bg-blue-100 text-blue-700",
    "bg-emerald-100 text-emerald-700",
    "bg-amber-100 text-amber-700",
    "bg-rose-100 text-rose-700",
    "bg-cyan-100 text-cyan-700",
];

function getAvatarColor(name: string): string {
    const idx = name.charCodeAt(0) % AVATAR_COLORS.length;
    return AVATAR_COLORS[idx];
}

export function CandidateCard({ candidate }: CandidateCardProps) {
    const {
        fullName,
        email,
        role,
        experience,
        status,
        appliedAt,
        portfolioUrl,
        coverLetter,
    } = candidate;

    const appliedDate = new Date(appliedAt).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });

    const preview =
        coverLetter.length > 100
            ? coverLetter.slice(0, 100).trim() + "…"
            : coverLetter;

    return (
        <article className="group flex flex-col gap-4 rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-md">
            {/* Header row */}
            <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                    {/* Avatar */}
                    <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${getAvatarColor(fullName)}`}
                        aria-hidden="true"
                    >
                        {getInitials(fullName)}
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-neutral-900">{fullName}</p>
                        <p className="text-xs text-neutral-500">{email}</p>
                    </div>
                </div>
                <StatusBadge status={status} />
            </div>

            {/* Role + Experience */}
            <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-700">
                    {role}
                </span>
                <span className="text-xs text-neutral-400">
                    {experience} yr{experience !== 1 ? "s" : ""} exp.
                </span>
            </div>

            {/* Cover letter preview */}
            <p className="line-clamp-3 text-xs leading-relaxed text-neutral-500">
                {preview}
            </p>

            {/* Footer row */}
            <div className="mt-auto flex items-center justify-between border-t border-neutral-50 pt-3">
                <span className="text-xs text-neutral-400">Applied {appliedDate}</span>
                {portfolioUrl && (
                    <a
                        href={portfolioUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-violet-600 transition hover:text-violet-800"
                    >
                        Portfolio →
                    </a>
                )}
            </div>
        </article>
    );
}
