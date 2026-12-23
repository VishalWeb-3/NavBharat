"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Field, inputCls } from "./ui";

export default function PasswordField({ label, autoComplete }: { label: string; autoComplete: "current-password" | "new-password" }) {
  const [shown, setShown] = useState(false);
  return (
    <div className="relative">
      <Field label={label}>
        <input required type={shown ? "text" : "password"} name="password" minLength={8} className={`${inputCls} pr-14`} autoComplete={autoComplete} />
      </Field>
      <button type="button" onClick={() => setShown(!shown)} aria-label="Show password" aria-pressed={shown} className="absolute right-1 bottom-0 grid h-[50px] w-12 place-items-center text-muted hover:text-ink">
        {shown ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
      </button>
    </div>
  );
}
