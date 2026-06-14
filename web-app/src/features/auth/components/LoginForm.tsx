"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";
import { loginSchema, type LoginSchema } from "../schemas/loginSchema";
import { signIn } from "@/services/auth.service";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { cn } from "@/utils/cn";

export function LoginForm() {
  // ─────────────────────────────────────────────────────────────────────────
  // Auth state — UNCHANGED from original
  // ─────────────────────────────────────────────────────────────────────────
  const router = useRouter();
  const searchParams = useSearchParams();
  const [serverError, setServerError] = useState<string | null>(null);

  // ─────────────────────────────────────────────────────────────────────────
  // UI-only state — NEW, does not touch auth
  // ─────────────────────────────────────────────────────────────────────────
  const [showPassword, setShowPassword] = useState(false);

  // ─────────────────────────────────────────────────────────────────────────
  // RHF + Zod — UNCHANGED from original
  // ─────────────────────────────────────────────────────────────────────────
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // ─────────────────────────────────────────────────────────────────────────
  // Submit handler — UNCHANGED from original
  // ─────────────────────────────────────────────────────────────────────────
  const onSubmit = async (values: LoginSchema) => {
    setServerError(null);
    try {
      await signIn({ email: values.email, password: values.password });
      const redirectTo = searchParams.get("redirectTo") ?? "/dashboard";
      router.push(redirectTo);
      router.refresh();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Something went wrong.",
      );
    }
  };

  // ─────────────────────────────────────────────────────────────────────────
  // Shared input className
  //
  // Passed via Input's className prop — merged by cn() inside Input.tsx.
  // Overrides default h-9/rounded-md with the taller h-12/rounded-xl from
  // the design reference. Light and dark mode colours are explicit rather
  // than using design tokens because the right panel has its own background
  // that differs from the global bg-background token.
  // ─────────────────────────────────────────────────────────────────────────
  const inputClass = cn(
    "h-12 rounded-xl",
    "bg-white border-gray-200 text-gray-900 placeholder:text-gray-400",
    "dark:bg-[#111827] dark:border-[#1e2433] dark:text-white dark:placeholder:text-gray-600",
  );

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5"
    >

      {/* ── Email field ──────────────────────────────────────────────────── */}
      {/*
        Icon positioning approach:
        Input.tsx renders <div wrapper> → <label> → <input> → <error text>.
        We cannot reliably position an icon with `top-1/2` relative to the
        full Input wrapper because that top-1/2 would land between the label
        and the error text, not inside the input row itself.

        Fix: manage the label manually as a plain <label> outside Input, then
        wrap only the <input> row in a `relative` div. The icon sits inside
        that wrapper, always centred within the input field at `top-1/2`.
        The `label` prop on Input is omitted — `id` is passed directly so
        the htmlFor association is preserved.
      */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="email"
          className="text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          Email address
        </label>

        <div className="relative">
          <Mail
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-gray-500"
            aria-hidden="true"
          />
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email address"
            error={errors.email?.message}
            className={cn(inputClass, "pl-10")}
            {...register("email")}
          />
        </div>
      </div>

      {/* ── Password field ───────────────────────────────────────────────── */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="password"
          className="text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          Password
        </label>

        <div className="relative">
          <Lock
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-gray-500"
            aria-hidden="true"
          />

          {/*
            type is controlled by showPassword state.
            All RHF registration (...register("password")) is unchanged —
            RHF reads the value from the DOM, not the input type, so toggling
            between "password" and "text" has zero effect on validation.
          */}
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            error={errors.password?.message}
            className={cn(inputClass, "pl-10 pr-11")}
            {...register("password")}
          />

          {/*
            Eye toggle.
            type="button" — mandatory inside a <form>. Without it the browser
            treats it as type="submit" and the form fires on every click.

            Vertical centering: `top-0 bottom-0 my-auto` constrains the
            button's centre to the input's own h-12 box. This works correctly
            even when Input.tsx renders an error <p> below the field, because
            the error sits outside this relative wrapper.
          */}
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className={cn(
              "absolute right-3.5 top-0 bottom-0 my-auto",
              "flex h-5 w-5 items-center justify-center",
              "text-gray-400 dark:text-gray-500",
              "hover:text-gray-600 dark:hover:text-gray-300",
              "transition-colors duration-150",
              "rounded-sm focus-visible:outline-none focus-visible:ring-2",
              "focus-visible:ring-primary focus-visible:ring-offset-1",
            )}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Forgot password — visual only, no onClick, no backend call */}
        <div className="flex justify-end">
          <button
            type="button"
            aria-disabled="true"
            className={cn(
              "text-xs font-medium",
              "text-primary hover:text-primary/80",
              "transition-colors duration-150",
              "rounded-sm focus-visible:outline-none focus-visible:ring-2",
              "focus-visible:ring-primary focus-visible:ring-offset-1",
            )}
          >
            Forgot password?
          </button>
        </div>
      </div>

      {/* ── Server error — UNCHANGED from original ───────────────────────── */}
      {serverError && (
        <div
          role="alert"
          className={cn(
            "flex items-start gap-2.5 rounded-md border border-danger/30 bg-danger/10 px-3 py-2.5",
          )}
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
          <p className="text-sm text-danger">{serverError}</p>
        </div>
      )}

      {/* ── Sign in button ───────────────────────────────────────────────── */}
      {/*
        variant, size, isLoading, type — all UNCHANGED.
        `className` adds h-12 and rounded-xl via tailwind-merge — it
        correctly wins over h-10 from size="lg" in Button.tsx.
        ArrowRight is suppressed while loading so it doesn't crowd the
        spinner that Button.tsx already renders when isLoading is true.
      */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        isLoading={isSubmitting}
        className="mt-1 h-14 w-full rounded-xl font-semibold"
      >
        {!isSubmitting && (
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        )}
        Sign in
      </Button>

      {/* ── OR divider ───────────────────────────────────────────────────── */}
      <div className="flex items-center gap-3" aria-hidden="true">
        <div className="h-px flex-1 bg-gray-200 dark:bg-[#1e2433]" />
        <span className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-600">
          OR
        </span>
        <div className="h-px flex-1 bg-gray-200 dark:bg-[#1e2433]" />
      </div>

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <p className="text-center text-xs text-gray-500 dark:text-gray-500">
        Don&apos;t have an account?{" "}
        <span className="font-semibold text-gray-700 dark:text-gray-300">
          Contact your administrator.
        </span>
      </p>

    </form>
  );
}
