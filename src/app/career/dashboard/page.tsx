import Dashboard from "./Dashboard";

export const metadata = { title: "Student Dashboard" };

export default function Page() {
  return (
    <section className="mx-auto max-w-[1100px] px-5 pt-32 pb-24">
      <Dashboard />
    </section>
  );
}
