"use client";

import { useState, useTransition, type FormEvent } from "react";
import { submitLeadAction } from "@/app/actions";
import { INTEREST_OPTIONS } from "@/lib/content";
import { LeadFormInfo } from "./LeadFormInfo";
import { LeadFormSuccess } from "./LeadFormSuccess";
import { LeadFormFields, type FormState } from "./LeadFormFields";

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  interest: INTEREST_OPTIONS[0],
  message: "",
  website: "",
};

function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
}

export function LeadForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [isPending, startTransition] = useTransition();

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: field === "phone" ? formatPhone(value) : value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrors({});
    setServerError(null);

    startTransition(async () => {
      const res = await submitLeadAction(form);
      if (res.success) {
        setIsSuccess(true);
        setForm(INITIAL_FORM);
      } else {
        if (res.fieldErrors) {
          setErrors(res.fieldErrors);
        }
        if (res.message && !res.fieldErrors) {
          setServerError(res.message);
        }
      }
    });
  };

  return (
    <section
      id="contato"
      aria-label="Contato e Consultoria"
      className="relative w-full py-20 md:py-28 px-4 sm:px-6 lg:px-8 scroll-mt-20 lg:scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <LeadFormInfo />
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-theme-surface border border-theme-border p-6 sm:p-8 md:p-10">
            {isSuccess ? (
              <LeadFormSuccess onReset={() => setIsSuccess(false)} />
            ) : (
              <LeadFormFields
                form={form}
                errors={errors}
                serverError={serverError}
                isPending={isPending}
                onChange={handleFieldChange}
                onSubmit={handleSubmit}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default LeadForm;
