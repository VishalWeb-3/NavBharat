import AuthForm from "@/components/AuthForm";
import { Flower } from "@/components/ui";
import { skipIfLoggedIn } from "@/lib/skip-if-logged-in";

export const metadata = { title: "Welcome Back" };

export default async function Page() {
  await skipIfLoggedIn();
  return (
    <section className="relative overflow-hidden pt-36 pb-24">
      <div className="grid-bg grid-fade absolute inset-0" />
      <div className="relative mx-auto max-w-[520px] px-5">
        <div className="text-center">
          <Flower className="mx-auto size-12" color="#ffb347" />
          <h1 className="mt-4 text-[40px] font-bold">Welcome Back</h1>
          <p className="mt-2 text-muted">Log in to view your assessments, reports and roadmap.</p>
        </div>
        <div className="mt-8 rounded-[10px] border border-line bg-white p-6 shadow-sm md:p-8">
          {/* Reset links go by email, which works once EMAIL_FROM is set */}
          <AuthForm mode="login" canReset={Boolean(process.env.EMAIL_FROM)} />
        </div>
      </div>
    </section>
  );
}
