"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CornerDownRight } from "lucide-react";
import { Field, inputCls } from "./ui";
import { getStudent, saveStudent } from "@/lib/store";

// shortcut: no real auth — saves the profile locally and redirects. Replace with Payload auth + MSG91 OTP.
export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [otp, setOtp] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (otp && !otpSent) return setOtpSent(true);
    const f = new FormData(e.currentTarget);
    if (mode === "register")
      saveStudent({
        name: String(f.get("name")),
        cls: Number(f.get("cls")),
        school: String(f.get("school")),
        email: String(f.get("email")),
        mobile: String(f.get("mobile")),
      });
    else if (!getStudent()) saveStudent({ name: "Student", cls: 10, school: "—", email: String(f.get("email") ?? ""), mobile: String(f.get("mobile") ?? "") });
    router.push("/career/dashboard");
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

      <div className="flex rounded-full bg-cream p-1 text-[15px] font-medium">
        {["Password", "OTP"].map((t, i) => (
          <button
            type="button"
            key={t}
            onClick={() => {
              setOtp(!!i);
              setOtpSent(false);
            }}
            className={`flex-1 rounded-full py-2 transition ${otp === !!i ? "bg-white shadow-sm" : ""}`}
          >
            {t}
          </button>
        ))}
      </div>

      <Field label="Mobile number *">
        <input required name="mobile" type="tel" pattern="[6-9][0-9]{9}" title="10-digit Indian mobile number" className={inputCls} />
      </Field>
      {otp ? (
        otpSent && (
          <Field label="Enter OTP *">
            <input required inputMode="numeric" pattern="[0-9]{6}" title="6-digit OTP" className={inputCls} autoComplete="one-time-code" />
          </Field>
        )
      ) : (
        <Field label="Password *">
          <input required type="password" name="password" minLength={8} className={inputCls} autoComplete={mode === "login" ? "current-password" : "new-password"} />
        </Field>
      )}

      <button className="mt-2 inline-flex items-center justify-center gap-2.5 rounded-[4px] bg-ink px-5 py-4 font-medium text-white transition hover:-translate-y-0.5">
        <CornerDownRight className="size-4" />
        {otp && !otpSent ? "Send OTP" : mode === "login" ? "Log In" : "Create Account"}
      </button>
      <p className="text-center text-[15px] text-muted">
        {mode === "login" ? "New here? " : "Already registered? "}
        <Link href={mode === "login" ? "/register" : "/login"} className="font-medium text-ink underline">
          {mode === "login" ? "Create an account" : "Log in"}
        </Link>
      </p>
    </form>
  );
}
