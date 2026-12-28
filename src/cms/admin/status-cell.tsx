import { statusLabels } from "./status";

export function StatusCell({ cellData }: { cellData?: string }) {
  const label = statusLabels[cellData ?? ""];
  return label ? (
    <span className={`vd-status is-${cellData}`}>{label}</span>
  ) : null;
}
