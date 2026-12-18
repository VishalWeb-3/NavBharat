"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CornerDownRight } from "lucide-react";
import { Field, inputCls } from "./ui";
import { login, register } from "@/lib/store";
import Turnstile from "./Turnstile";

// shortcut: password only; the OTP option returns once an SMS provider (MSG91 + DLT) is chosen.
export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [welcome, setWelcome] = useState(""); // first name once logged in; opens the success popup
  const [attempt, setAttempt] = useState(0); // remounts Turnstile: each token works once

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    setError("");
    try {
      const student = mode === "register" ? await register(fields) : await login(String(fields.mobile), String(fields.password));
      // ?next= only ever holds a path on this site.
      const next = new URLSearchParams(window.location.search).get("next");
      const to = next?.startsWith("/") && !next.startsWith("//") ? next : "/career/dashboard";
      router.prefetch(to);
      setWelcome(student.name.split(" ")[0]);
      await new Promise((done) => setTimeout(done, 1800)); // long enough to read the popup
      router.push(to);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setAttempt((n) => n + 1);
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-4">
      {mode === "register" && (
        <>
          <Field label="Full name *">
            <input required name="name" className={inputCls} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Class *">
              <select required name="cls" className={inputCls} defaultValue="">
                <option value="" disabled>
                  Select
                </option>
                {[8, 9, 10, 11, 12].map((c) => (
                  <option key={c} value={c}>
                    Class {c}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="School name *">
              <input required name="school" className={inputCls} />
            </Field>
          </div>
          <Field label="Email address *">
            <input required type="email" name="email" className={inputCls} />
          </Field>
        </>
      )}

      <Field label="Mobile number *">
        <input required name="mobile" type="tel" autoComplete="tel-national" pattern="[6-9][0-9]{9}" title="10-digit Indian mobile number" className={inputCls} />
      </Field>
      <Field label="Password *">
        <input required type="password" name="password" minLength={8} className={inputCls} autoComplete={mode === "login" ? "current-password" : "new-password"} />
      </Field>
      {mode === "register" && (
        <label className="flex items-start gap-3 text-[15px]">
          <input required type="checkbox" name="consent" value="yes" className="mt-1 size-4 shrink-0" />
          <span>
            I am the student&apos;s parent or guardian, or I have their permission to sign up. I agree to the{" "}
            <Link href="/privacy" target="_blank" className="underline">Privacy Policy</Link> and{" "}
            <Link href="/terms" target="_blank" className="underline">Terms</Link>.
          </span>
        </label>
      )}
      {mode === "register" && <Turnstile key={attempt} />}
      {error && (
        <p role="alert" className="rounded-[4px] bg-pink px-4 py-3 text-[15px]">
          {error}
        </p>
      )}

      <button disabled={busy} className="mt-2 disabled:opacity-60 inline-flex items-center justify-center gap-2.5 rounded-[4px] bg-ink px-5 py-4 font-medium text-white transition hover:-translate-y-0.5">
        <CornerDownRight className="size-4" />
        {busy ? "Please wait…" : mode === "login" ? "Log In" : "Create Account"}
      </button>
      {welcome && (
        <dialog
          ref={(el) => void (el && !el.open && el.showModal())}
          aria-labelledby="welcome-title"
          className="success-popup m-auto w-[min(360px,calc(100%-40px))] rounded-[10px] bg-white px-8 py-10 text-center text-ink shadow-xl outline-none backdrop:bg-ink/40"
        >
          <svg viewBox="0 0 52 52" aria-hidden className="mx-auto size-20 rounded-full bg-green">
            <path d="M15 27l8 8 15-17" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
          </svg>
          <h2 id="welcome-title" className="mt-6 text-[28px] leading-tight font-bold">
            {mode === "login" ? `Welcome back, ${welcome}!` : `Welcome, ${welcome}!`}
          </h2>
          <p className="mt-2 text-muted">{mode === "login" ? "You're logged in." : "Your account is ready."}</p>
        </dialog>
      )}
      {mode === "login" && (
        <p className="text-center text-[15px] text-muted">
          Forgot your password? <Link href="/contact" className="font-medium text-ink underline">Contact the school</Link> to reset it.
        </p>
      )}
      <p className="text-center text-[15px] text-muted">
        {mode === "login" ? "New here? " : "Already registered? "}
        <Link href={mode === "login" ? "/register" : "/login"} className="font-medium text-ink underline">
          {mode === "login" ? "Create an account" : "Log in"}
        </Link>
      </p>
    </form>
  );
}
