import NextLink from "next/link";
import type { ComponentProps } from "react";

/** Next.js's link without loading every linked page in advance, which cost the server far more than the pages people open. */
export default function Link(props: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={false} {...props} />;
}
