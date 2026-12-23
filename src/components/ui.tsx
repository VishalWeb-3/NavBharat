import Link from "@/components/Link";
import { CornerDownRight } from "lucide-react";
import { toneBg, type Tone } from "@/lib/content";

export function Button({
  href,
  children,
  variant = "yellow",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "yellow" | "dark" | "white";
  className?: string;
}) {
  const styles = {
    yellow: "bg-yellow text-ink",
    dark: "bg-ink text-white",
    white: "bg-white text-ink border border-line",
  }[variant];
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-[4px] px-5 py-3.5 text-[16px] font-medium transition hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-8px_rgb(0_0_0/0.35)] ${styles} ${className}`}
    >
      <CornerDownRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.2} />
      {children}
    </Link>
  );
}

export function Tag({ children, tone }: { children: React.ReactNode; tone: Tone }) {
  return <span className={`rounded-full px-3 py-1 text-[14px] font-medium whitespace-nowrap ${toneBg[tone]}`}>{children}</span>;
}

/** Hand-written note with a curly arrow, used next to every section heading. */
export function Note({ children, className = "", flip = false }: { children: React.ReactNode; className?: string; flip?: boolean }) {
  return (
    <span className={`pointer-events-none inline-flex flex-col items-start font-hand text-[22px] leading-none text-ink ${className}`}>
      {children}
      <svg viewBox="0 0 50 50" className={`mt-1 size-10 ${flip ? "-scale-x-100 self-end" : "ml-4"}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M8 4c4 14 12 26 30 34" />
        <path d="M30 40l9-1-4-8" />
      </svg>
    </span>
  );
}

export function SectionHead({
  title,
  note,
  className = "",
  noteSide = "right",
}: {
  title: React.ReactNode;
  note?: string;
  className?: string;
  noteSide?: "left" | "right";
}) {
  return (
    <div data-reveal className={`relative mx-auto flex w-fit items-end gap-4 ${className}`}>
      {note && noteSide === "left" && <Note className="hidden -translate-y-6 md:inline-flex">{note}</Note>}
      <h2 className="text-[40px] font-bold leading-[1.05] md:text-[64px]">{title}</h2>
      {note && noteSide === "right" && (
        <Note flip className="hidden -translate-y-8 md:inline-flex">
          {note}
        </Note>
      )}
    </div>
  );
}

export function Flower({ className = "size-14", color = "#2eb67d" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <g fill={color}>
        {[0, 90, 180, 270].map((r) => (
          <path key={r} d="M30 30C30 14 21 4 4 4c0 17 10 26 26 26z" transform={`rotate(${r} 32 32)`} />
        ))}
      </g>
    </svg>
  );
}

export function Asterisk({ className = "size-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden fill="currentColor">
      {[0, 45, 90, 135].map((r) => (
        <rect key={r} x="21" y="2" width="6" height="44" rx="3" transform={`rotate(${r} 24 24)`} />
      ))}
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2 whitespace-nowrap" aria-label="Nav Bharat Gurukul home">
      {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
      <img src="/logo.webp" alt="" width={56} height={56} className="size-14" />
      <span className="flex flex-col text-[17px] font-semibold leading-[1.05] tracking-tight">
        Nav Bharat
        <span className="text-muted">Gurukul</span>
      </span>
    </Link>
  );
}

/** Inner-page banner that mirrors the template's hero look. */
export function PageHero({ title, note, text, children }: { title: string; note?: string; text?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line pt-36 pb-20 md:pt-44 md:pb-24">
      <div className="grid-bg grid-fade absolute inset-0" />
      <div data-hero className="relative mx-auto max-w-4xl px-5 text-center">
        {note && <p className="font-hand text-[26px]">{note}</p>}
        <h1 className="mt-2 text-[44px] font-bold leading-[1.02] md:text-[72px]">{title}</h1>
        {text && <p className="mx-auto mt-5 max-w-2xl text-[18px] text-muted md:text-[20px]">{text}</p>}
        {children && <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>}
      </div>
    </section>
  );
}

export const container = "mx-auto w-full max-w-[1240px] px-5";

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-[15px] font-medium">
      {label}
      {children}
    </label>
  );
}
export const inputCls =
  "min-h-[50px] w-full rounded-[6px] border border-line bg-white px-4 py-3 text-[16px] font-normal outline-none transition focus:border-ink focus:ring-2 focus:ring-yellow";

/** The message shows once a wrong number has been typed, and stays: the browser's own bubble can vanish while the page scrolls. */
export function MobileField(props: { placeholder?: string }) {
  return (
    <Field label="Mobile number *">
      <input required name="mobile" type="tel" autoComplete="tel-national" pattern="[6-9][0-9]{9}" title="10-digit Indian mobile number" className={`peer ${inputCls} user-invalid:border-red-700`} {...props} />
      <span className="hidden text-[14px] font-normal text-red-700 peer-user-invalid:block">Enter a 10-digit mobile number starting with 6, 7, 8 or 9, without +91 or spaces.</span>
    </Field>
  );
}
