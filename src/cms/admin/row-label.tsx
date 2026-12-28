"use client";

import { useRowLabel } from "@payloadcms/ui";

/** Names a list row after its own text instead of "Item 01". */
export function RowLabel() {
  const { data, rowNumber } = useRowLabel<Record<string, unknown>>();
  const text = [
    data?.question,
    data?.title,
    data?.name,
    data?.quote,
    data?.platform,
    data?.when,
    data?.caption,
    data?.label,
    data?.text,
  ].find((value) => typeof value === "string" && value !== "");
  return <span>{(text as string) ?? `${(rowNumber ?? 0) + 1}`}</span>;
}
