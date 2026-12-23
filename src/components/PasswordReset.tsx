"use client";

import { useState, type FormEvent } from "react";
import { MobileField } from "./ui";
import PasswordField from "./PasswordField";
import Turnstile from "./Turnstile";
import { requestReset, resetPassword } from "@/lib/store";

const button = "mt-2 rounded-[4px] bg-ink px-5 py-4 font-medium text-white transition hover:-translate-y-0.5 disabled:opacity-60";

/** Asks for the reset email, or sets the new password when opened from that email (/reset-password#token). */
export default function PasswordReset({ step }: { step: "request" | "reset" }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [attempt, setAttempt] = useState(0); // remounts Turnstile: each token works once

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    setError("");
    try {
      if (step === "request") {
        await requestReset(fields);
        setSent(true);
      } else {
        await resetPassword(window.location.hash.slice(1), String(fields.password));
        window.location.replace("/career/dashboard"); // also drops the link's token from the browser history
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setAttempt((n) => n + 1);
      setBusy(false);
    }
  };

  if (sent) return <p role="status" className="text-center">If this number has an account, we&apos;ve emailed a reset link to its email address. The link works for 1 hour. Check your spam folder too.</p>;

  return (
    <form onSubmit={submit} className="grid gap-4">
      {step === "request" ? <MobileField /> : <PasswordField label="New password *" autoComplete="new-password" />}
      {step === "request" && <Turnstile key={attempt} />}
      {error && <p role="alert" className="rounded-[4px] bg-pink px-4 py-3 text-[15px]">{error}</p>}
      <button disabled={busy} className={button}>{busy ? "Please wait…" : step === "request" ? "Email Me a Reset Link" : "Save New Password"}</button>
    </form>
  );
}
