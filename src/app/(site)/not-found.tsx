import { Button, PageHero } from "@/components/ui";
import Animations from "@/components/Animations";

export default function NotFound() {
  return (
    <>
      <PageHero note="404" title="Page Not Found" text="The page you're looking for doesn't exist or has moved.">
        <Button href="/">Back to Home</Button>
      </PageHero>
      <Animations />
    </>
  );
}
