import type { ApplicationFormData, FormErrors } from "@/types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[\d\s\-().]{7,15}$/;
const URL_RE   = /^https?:\/\/.+/;

export function validateApplicationForm(
  data: ApplicationFormData
): FormErrors {
  const errors: FormErrors = {};

  if (!data.fullName.trim()) {
    errors.fullName = "Full name is required.";
  } else if (data.fullName.trim().length < 2) {
    errors.fullName = "Must be at least 2 characters.";
  }

  if (!data.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!EMAIL_RE.test(data.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!PHONE_RE.test(data.phone)) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!data.role.trim()) {
    errors.role = "Please select or enter a role.";
  }

  const exp = Number(data.experience);
  if (!data.experience) {
    errors.experience = "Years of experience is required.";
  } else if (isNaN(exp) || exp < 0 || exp > 50) {
    errors.experience = "Enter a value between 0 and 50.";
  }

  if (data.portfolioUrl && !URL_RE.test(data.portfolioUrl)) {
    // not a FormErrors field strictly, but we surface it via a cast
    (errors as Record<string, string>).portfolioUrl =
      "URL must start with http:// or https://";
  }

  if (!data.coverLetter.trim()) {
    errors.coverLetter = "Cover letter is required.";
  } else if (data.coverLetter.trim().length < 50) {
    errors.coverLetter = "Cover letter must be at least 50 characters.";
  }

  return errors;
}

export const hasErrors = (errors: FormErrors): boolean =>
  Object.keys(errors).length > 0;
