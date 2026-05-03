"use client";

import { useState, useCallback } from "react";
import type { ApplicationFormData, FormErrors } from "@/types";
import { candidateApi } from "@/lib/api";
import { validateApplicationForm, hasErrors } from "@/lib/validation";

type SubmitState = "idle" | "loading" | "success" | "error";

const INITIAL_FORM: ApplicationFormData = {
    fullName: "",
    email: "",
    phone: "",
    role: "",
    experience: "",
    portfolioUrl: "",
    coverLetter: "",
};

export function useApplicationForm(onSuccess?: () => void) {
    const [formData, setFormData] = useState<ApplicationFormData>(INITIAL_FORM);
    const [errors, setErrors] = useState<FormErrors>({});
    const [touched, setTouched] = useState<Partial<Record<keyof ApplicationFormData, boolean>>>({});
    const [submitState, setSubmitState] = useState<SubmitState>("idle");
    const [submitError, setSubmitError] = useState<string | null>(null);

    // Update a single field
    const setField = useCallback(
        <K extends keyof ApplicationFormData>(key: K, value: ApplicationFormData[K]) => {
            setFormData((prev) => ({ ...prev, [key]: value }));
            // Re-validate the touched field on change
            if (touched[key]) {
                const next = { ...formData, [key]: value };
                const nextErrors = validateApplicationForm(next);
                setErrors((prev) => ({
                    ...prev,
                    [key]: nextErrors[key as keyof FormErrors],
                }));
            }
        },
        [formData, touched]
    );

    // Mark field as touched on blur → show inline error
    const touchField = useCallback((key: keyof ApplicationFormData) => {
        setTouched((prev) => ({ ...prev, [key]: true }));
        const fieldErrors = validateApplicationForm(formData);
        if (fieldErrors[key as keyof FormErrors]) {
            setErrors((prev) => ({
                ...prev,
                [key]: fieldErrors[key as keyof FormErrors],
            }));
        }
    }, [formData]);

    const submit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();

        // Validate all fields before submit
        const allErrors = validateApplicationForm(formData);
        setErrors(allErrors);
        setTouched(
            Object.fromEntries(Object.keys(formData).map((k) => [k, true]))
        );

        if (hasErrors(allErrors)) return;

        setSubmitState("loading");
        setSubmitError(null);

        try {
            await candidateApi.create(formData);
            setSubmitState("success");
            setFormData(INITIAL_FORM);
            setTouched({});
            setErrors({});
            onSuccess?.();
        } catch (err) {
            setSubmitState("error");
            setSubmitError(
                err instanceof Error ? err.message : "Submission failed. Please try again."
            );
        }
    }, [formData, onSuccess]);

    const reset = useCallback(() => {
        setFormData(INITIAL_FORM);
        setErrors({});
        setTouched({});
        setSubmitState("idle");
        setSubmitError(null);
    }, []);

    return {
        formData,
        errors,
        touched,
        submitState,
        submitError,
        setField,
        touchField,
        submit,
        reset,
    };
}
