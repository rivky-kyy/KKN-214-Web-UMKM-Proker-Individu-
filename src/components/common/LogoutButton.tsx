"use client";

import { useFormStatus } from "react-dom";
import { logoutAction } from "@/lib/auth/actions";
import { LogOut, Loader2 } from "lucide-react";

interface LogoutButtonProps {
  className?: string;
  hideTextOnMobile?: boolean;
}

function SubmitButton({ className, hideTextOnMobile }: LogoutButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={
        className ||
        "inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-red-700 hover:bg-red-50 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      }
      title="Keluar dari akun"
    >
      {pending ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin text-red-700 shrink-0" />
          <span className={hideTextOnMobile ? "hidden sm:inline" : ""}>
            Keluar...
          </span>
        </>
      ) : (
        <>
          <LogOut className="w-4 h-4 text-red-700 shrink-0" />
          <span className={hideTextOnMobile ? "hidden sm:inline" : ""}>
            Keluar
          </span>
        </>
      )}
    </button>
  );
}

export function LogoutButton(props: LogoutButtonProps) {
  return (
    <form action={logoutAction}>
      <SubmitButton {...props} />
    </form>
  );
}
