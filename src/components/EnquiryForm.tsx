"use client";

import { useState } from "react";
import { CheckCircle2, CornerDownRight } from "lucide-react";
import { Field, inputCls } from "./ui";

// shortcut: form only validates and shows success — wire to POST /api/enquiries (Payload) when the backend exists.
export default function EnquiryForm({ full = false }: { full?: boolean }) {
  const [sent, setSent] = useState(false);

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
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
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
          {["Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12"].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </Field>
      <Field label="Interested class *">
        <select required name="interested" className={inputCls} defaultValue="">
          <option value="" disabled>
            Select
          </option>
          <option>Class IX</option>
          <option>Class XI (Science)</option>
        </select>
      </Field>
      <Field label="Programme of interest *">
        <select required name="programme" className={inputCls} defaultValue="">
          <option value="" disabled>
            Select
          </option>
          {["CBSE Academics only", "JEE Foundation / Preparation", "NDA Foundation / Preparation", "Career Counselling"].map((c) => (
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
            <select name="residential" className={inputCls} defaultValue="Day scholar">
              <option>Day scholar</option>
              <option>Hostel (residential)</option>
            </select>
          </Field>
          <div className="sm:col-span-2">
            <Field label="Message (optional)">
              <textarea name="message" rows={3} className={inputCls} placeholder="Anything you'd like us to know" />
            </Field>
          </div>
        </>
      )}
      <button className="mt-2 inline-flex items-center justify-center gap-2.5 rounded-[4px] bg-ink px-5 py-4 font-medium text-white transition hover:-translate-y-0.5 sm:col-span-2">
        <CornerDownRight className="size-4" /> Submit Enquiry
      </button>
    </form>
  );
}
