import { Suspense } from "react";
import ProgrammePage, { programmeMeta, programmeParams } from "@/components/ProgrammePage";

export const generateStaticParams = () => programmeParams("academics");
export const generateMetadata = ({ params }: PageProps<"/academics/[slug]">) => programmeMeta(params);

export default function Page({ params }: PageProps<"/academics/[slug]">) {
  return (
    <Suspense>
      <ProgrammePage params={params} section="academics" />
    </Suspense>
  );
}
