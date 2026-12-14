import { Suspense } from "react";
import ProgrammePage, { programmeMeta, programmeParams } from "@/components/ProgrammePage";

export const generateStaticParams = () => programmeParams("exams");
export const generateMetadata = ({ params }: PageProps<"/exams/[slug]">) => programmeMeta(params);

export default function Page({ params }: PageProps<"/exams/[slug]">) {
  return (
    <Suspense>
      <ProgrammePage params={params} section="exams" />
    </Suspense>
  );
}
