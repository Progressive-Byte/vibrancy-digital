import { getCopy } from "@/lib/cms";
import type { Question } from "@/lib/service-pages";
import { FaqList } from "./faq-list";

export async function Faq({
  helpHref = "/contact",
  ...props
}: {
  label: string;
  items: Question[];
  helpTitle: string;
  helpText: string;
  helpHref?: string;
}) {
  const { faq, faces } = await getCopy("shared");
  return (
    <FaqList {...faq} faces={faces.items} helpHref={helpHref} {...props} />
  );
}
