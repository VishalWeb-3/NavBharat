import { RichText } from "@payloadcms/richtext-lexical/react";
import type { Page } from "@/payload-types";

/** Text written in the /admin editor, in the site's style. */
export default function RichBody({ body }: { body: Page["body"] }) {
  return (
    <RichText
      data={body}
      className="mx-auto max-w-3xl space-y-5 px-5 py-20 text-[17px] leading-relaxed text-[#484848] [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-yellow [&_blockquote]:pl-5 [&_h1]:text-[36px] [&_h2]:text-[30px] [&_h3]:text-[24px] [&_h4]:text-[20px] [&_:is(h1,h2,h3,h4,h5,h6)]:leading-tight [&_:is(h1,h2,h3,h4,h5,h6)]:font-semibold [&_:is(h1,h2,h3,h4,h5,h6)]:text-ink [&_img]:h-auto [&_img]:w-full [&_img]:rounded-[4px] [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6"
    />
  );
}
