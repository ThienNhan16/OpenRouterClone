"use client";

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button, Card, Input, Textarea } from "@openroute/ui";

import { trackAnalyticsEvent } from "@/lib/analytics";

const contactSalesSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  workEmail: z.string().email("Use a valid work email."),
  company: z.string().min(2, "Company is required."),
  useCase: z.string().min(10, "Add a bit more detail about the workload.")
});

type ContactSalesValues = z.infer<typeof contactSalesSchema>;

export function ContactSalesForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful, isSubmitting }
  } = useForm<ContactSalesValues>({
    resolver: zodResolver(contactSalesSchema),
    defaultValues: {
      name: "",
      workEmail: "",
      company: "",
      useCase: ""
    }
  });

  const onSubmit = handleSubmit(async (values) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    trackAnalyticsEvent("contact_sales_requested", {
      company: values.company,
      use_case_length: values.useCase.length
    });
    reset();
  });

  return (
    <Card title="Talk to sales" description="Mock form wired with React Hook Form + Zod so backend integration stays isolated later.">
      <form className="grid gap-4" onSubmit={onSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm">
            <span>Name</span>
            <Input {...register("name")} placeholder="Avery Chen" />
            {errors.name ? <span className="text-xs text-[color:var(--danger-500)]">{errors.name.message}</span> : null}
          </label>
          <label className="grid gap-2 text-sm">
            <span>Work email</span>
            <Input {...register("workEmail")} placeholder="avery@company.com" />
            {errors.workEmail ? (
              <span className="text-xs text-[color:var(--danger-500)]">{errors.workEmail.message}</span>
            ) : null}
          </label>
        </div>
        <label className="grid gap-2 text-sm">
          <span>Company</span>
          <Input {...register("company")} placeholder="Northbank Labs" />
          {errors.company ? <span className="text-xs text-[color:var(--danger-500)]">{errors.company.message}</span> : null}
        </label>
        <label className="grid gap-2 text-sm">
          <span>Use case</span>
          <Textarea {...register("useCase")} placeholder="We need multi-provider routing with privacy mode and project-level billing..." />
          {errors.useCase ? <span className="text-xs text-[color:var(--danger-500)]">{errors.useCase.message}</span> : null}
        </label>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[color:var(--muted-foreground)]">
            This UI is mock-first. Later integration only needs a real `POST /api/public/contact-sales`.
          </p>
          <Button type="submit">{isSubmitting ? "Sending..." : "Request demo"}</Button>
        </div>
        {isSubmitSuccessful ? (
          <p className="text-sm text-[color:var(--accent-700)]">Mock submission received. A sales workflow can plug in here next.</p>
        ) : null}
      </form>
    </Card>
  );
}
