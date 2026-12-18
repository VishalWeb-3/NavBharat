"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, CornerDownRight } from "lucide-react";
import { currentClasses, interestedClasses, programmes, residentialOptions } from "@/lib/enquiries";
import { Field, inputCls } from "./ui";
import Turnstile from "./Turnstile";

export default function EnquiryForm({ full = false }: { full?: boolean }) {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0); // bumps to remount Turnstile: each token works once

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setError("");
    setSubmitting(true);
    try {
      const response = await fetch("/api/enquire", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        setSent(true);
      } else {
        const result = await response.json();
        setError(result.error || "Your enquiry could not be saved. Please try again.");
        setAttempt((n) => n + 1);
      }
    } catch {
      setError("Your enquiry could not be saved. Please try again.");
      setAttempt((n) => n + 1);
    } finally {
      setSubmitting(false);
    }
  }

  if (sent)
    return (
      <div className="flex flex-col items-center gap-3 py-12 text-center">
        <CheckCircle2 className="size-14 text-green" />
        <h3 className="text-[28px] font-semibold">Thank you!</h3>
        <p className="max-w-sm text-muted">Your enquiry has been received. Our admissions team will contact you within 24 hours.</p>
        <button onClick={() => setSent(false)} className="mt-2 underline">
          Submit another enquiry
        </button>
      </div>
    );

  return (
    <form
      onSubmit={submit}
      className="grid gap-4 sm:grid-cols-2"
    >
      <Field label="Student name *">
        <input required name="student" className={inputCls} placeholder="Full name" />
      </Field>
      <Field label="Parent / Guardian name *">
        <input required name="parent" className={inputCls} placeholder="Full name" />
      </Field>
      <Field label="Mobile number *">
        <input required name="mobile" type="tel" pattern="[6-9][0-9]{9}" title="10-digit Indian mobile number" className={inputCls} placeholder="10-digit mobile" />
      </Field>
      <Field label="Current class *">
        <select required name="current" className={inputCls} defaultValue="">
          <option value="" disabled>
            Select
          </option>
          {currentClasses.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </Field>
      <Field label="Interested class *">
        <select required name="interested" className={inputCls} defaultValue="">
          <option value="" disabled>
            Select
          </option>
          {interestedClasses.map((c) => <option key={c}>{c}</option>)}
        </select>
      </Field>
      <Field label="Programme of interest *">
        <select required name="programme" className={inputCls} defaultValue="">
          <option value="" disabled>
            Select
          </option>
          {programmes.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </Field>
      {full && (
        <>
          <Field label="Previous academic performance">
            <input name="performance" className={inputCls} placeholder="e.g. 88% in Class 8" />
          </Field>
          <Field label="Residential preference">
            <select name="residential" className={inputCls} defaultValue={residentialOptions[0]}>
              {residentialOptions.map((option) => <option key={option}>{option}</option>)}
            </select>
          </Field>
          <div className="sm:col-span-2">
            <Field label="Message (optional)">
              <textarea name="message" rows={3} className={inputCls} placeholder="Anything you'd like us to know" />
            </Field>
          </div>
        </>
      )}
      <div className="sm:col-span-2">
        <Turnstile key={attempt} />
      </div>
      <p className="text-[14px] text-muted sm:col-span-2">
        By submitting, you agree that the school may contact you about this enquiry. See our <Link href="/privacy" target="_blank" className="underline">Privacy Policy</Link>.
      </p>
      {error && <p role="alert" className="text-sm text-red-700 sm:col-span-2">{error}</p>}
      <button disabled={submitting} className="mt-2 inline-flex items-center justify-center gap-2.5 rounded-[4px] bg-ink px-5 py-4 font-medium text-white transition hover:-translate-y-0.5 disabled:opacity-60 sm:col-span-2">
        <CornerDownRight className="size-4" /> {submitting ? "Submitting…" : "Submit Enquiry"}
      </button>
    </form>
  );
}
