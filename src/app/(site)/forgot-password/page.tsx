import PasswordReset from "@/components/PasswordReset";

export const metadata = { title: "Forgot Your Password?" };

export default function Page() {
  return (
    <section className="relative overflow-hidden pt-36 pb-24">
      <div className="grid-bg grid-fade absolute inset-0" />
      <div className="relative mx-auto max-w-[520px] px-5">
        <h1 className="text-center text-[40px] leading-tight font-bold">Forgot Your Password?</h1>
        <p className="mt-2 text-center text-muted">Enter your mobile number and we&apos;ll email a reset link to the address on your account.</p>
        <div className="mt-8 rounded-[10px] border border-line bg-white p-6 shadow-sm md:p-8">
          <PasswordReset step="request" />
        </div>
      </div>
    </section>
  );
}
