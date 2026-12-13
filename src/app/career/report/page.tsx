import Report from "./Report";

export const metadata = { title: "Career Report", description: "Personalised career recommendation report." };

export default function Page() {
  return (
    <section className="mx-auto max-w-[1100px] px-5 pt-32 pb-24">
      <Report />
    </section>
  );
}
