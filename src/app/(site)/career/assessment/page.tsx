import Assessment from "./Assessment";

export const metadata = { title: "Career Discovery Assessment", description: "Interactive career interest and strength assessment for Classes 8–12." };

export default function Page() {
  return (
    <section className="relative min-h-[80vh] overflow-hidden pt-36 pb-24">
      <div className="grid-bg grid-fade absolute inset-0" />
      <div className="relative mx-auto max-w-[860px] px-5">
        <Assessment />
      </div>
    </section>
  );
}
