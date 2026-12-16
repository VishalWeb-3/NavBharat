import ProgrammePage, { programmeMeta } from "@/components/ProgrammePage";

export const generateMetadata = ({ params }: PageProps<"/academics/[slug]">) => programmeMeta(params);

export default function Page({ params }: PageProps<"/academics/[slug]">) {
  return <ProgrammePage params={params} section="academics" />;
}
