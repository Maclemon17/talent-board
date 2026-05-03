import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface BaseProps {
    label: string;
    error?: string;
    hint?: string;
    required?: boolean;
}

type InputProps = BaseProps & {
    as?: "input";
} & InputHTMLAttributes<HTMLInputElement>;

type TextareaProps = BaseProps & {
    as: "textarea";
    rows?: number;
} & TextareaHTMLAttributes<HTMLTextAreaElement>;

type FormFieldProps = InputProps | TextareaProps;

export function FormField(props: FormFieldProps) {
    const { label, error, hint, required, as = "input", ...rest } = props;

    const baseClass = [
        "w-full rounded-xl border px-4 py-3 text-sm bg-white",
        "text-neutral-900 placeholder:text-neutral-400",
        "outline-none transition-all duration-150",
        "focus:ring-2 focus:ring-offset-0",
        error
            ? "border-rose-400 focus:border-rose-400 focus:ring-rose-100"
            : "border-neutral-200 focus:border-neutral-400 focus:ring-neutral-100",
    ].join(" ");

    return (
        <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                {label}
                {required && <span className="ml-0.5 text-rose-400">*</span>}
            </label>

            {as === "textarea" ? (
                <textarea
                    {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
                    rows={(props as TextareaProps).rows ?? 5}
                    className={`${baseClass} resize-none leading-relaxed`}
                />
            ) : (
                <input
                    {...(rest as InputHTMLAttributes<HTMLInputElement>)}
                    className={baseClass}
                />
            )}

            {hint && !error && <p className="text-xs text-neutral-400">{hint}</p>}
            {error && (
                <p className="flex items-center gap-1 text-xs text-rose-500">
                    <span aria-hidden>⚠</span> {error}
                </p>
            )}
        </div>
    );
}
