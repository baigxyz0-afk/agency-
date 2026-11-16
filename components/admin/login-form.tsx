"use client";

import { useActionState } from "react";
import { login } from "@/app/admin/actions/auth";
import { initialActionState } from "@/lib/admin-form-state";
import { Button } from "@/components/ui/button";

const inputClasses =
  "w-full rounded-sm border border-[#202938] bg-[#0D111A] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder:text-[#6B7280] transition-colors focus:border-[#3B82F6] focus:outline-none focus:ring-1 focus:ring-[#3B82F6]";

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(login, initialActionState);

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-[#A8B1C2]">Email</label>
        <input id="email" name="email" type="email" required autoComplete="username" className={`mt-1.5 ${inputClasses}`} />
        {state.fieldErrors.email && <p className="mt-1.5 text-sm text-error">{state.fieldErrors.email}</p>}
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-[#A8B1C2]">Password</label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className={`mt-1.5 ${inputClasses}`} />
        {state.fieldErrors.password && <p className="mt-1.5 text-sm text-error">{state.fieldErrors.password}</p>}
      </div>

      {state.status === "error" && state.message && (
        <p className="text-sm text-error" role="alert">{state.message}</p>
      )}

      <Button type="submit" disabled={isPending} className="w-full justify-center">
        {isPending ? "Signing in…" : "Sign In"}
      </Button>
    </form>
  );
}
