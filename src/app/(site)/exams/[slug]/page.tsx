import ProgrammePage, { programmeMeta } from "@/components/ProgrammePage";

export const generateMetadata = ({ params }: PageProps<"/exams/[slug]">) => programmeMeta(params);

export default function Page({ params }: PageProps<"/exams/[slug]">) {
  return <ProgrammePage params={params} section="exams" />;
}
