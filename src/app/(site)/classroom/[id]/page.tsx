import config from "@payload-config";
import { headers } from "next/headers";
import Link from "next/link";
import { getPayload } from "payload";
import Classroom from "./Classroom";

export const metadata = { title: "Live Class" };

export default async function Page({ params }: PageProps<"/classroom/[id]">) {
  const id = Number((await params).id);
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  const cls = user && Number.isInteger(id) ? await payload.findByID({ collection: "live-classes", id, depth: 0, user, overrideAccess: false, disableErrors: true }) : null;
  return (
    <section className="mx-auto max-w-[700px] px-5 pt-40 pb-24 text-center">
      {cls ? (
        <Classroom id={cls.id} title={cls.title} startsAt={cls.startsAt} minutes={cls.minutes} />
      ) : (
        <>
          <h1 className="text-[36px] font-bold">This class isn&apos;t open to your account</h1>
          <p className="mt-4 text-muted">
            <Link href={`/login?next=/classroom/${id || ""}`} className="underline">Log in as a student</Link> or{" "}
            <Link href="/admin" className="underline">log in as a teacher</Link>. If you already are, ask the school to add you to the batch.
          </p>
        </>
      )}
    </section>
  );
}
