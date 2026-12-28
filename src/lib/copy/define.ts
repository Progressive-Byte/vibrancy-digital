/** Lists whose rows match a drawing, so the dashboard keeps their number and order. */
const fixedLists = new WeakSet<object>();
/** Lists that can grow without breaking the design. */
const freeLists = new WeakSet<object>();

export function fixed<T>(rows: readonly T[]): T[] {
  const list = [...rows];
  fixedLists.add(list);
  return list;
}

export function free<T>(rows: readonly T[]): T[] {
  const list = [...rows];
  freeLists.add(list);
  return list;
}

export const isFixed = (list: object) => fixedLists.has(list);
export const isFree = (list: object) => freeLists.has(list);

/** Measurements and colours of the drawings. They stay in the code. */
const designKeys = new Set([
  "num",
  "bar",
  "cover",
  "spend",
  "tone",
  "color",
  "x",
  "y",
  "width",
  "height",
  "avatars",
]);

export const isDesign = (key: string, value: unknown) =>
  typeof value === "boolean" || designKeys.has(key);

export const isPicture = (value: unknown): value is string =>
  typeof value === "string" && value.startsWith("/images/");

type Row = Record<string, unknown>;

/** One row with every key that any row of the list has. */
export function rowShape(list: readonly Row[]): Row {
  return Object.assign({}, ...[...list].reverse());
}

/**
 * Puts what was saved in the dashboard over the wording in the code. Anything
 * that was never saved keeps the wording in the code; an emptied text stays
 * empty, and an emptied picture goes back to the original one.
 */
export function mergeCopy<T>(base: T, saved: unknown): T {
  return merge(base, saved) as T;
}

function merge(base: unknown, saved: unknown): unknown {
  if (saved === undefined) return base;
  if (isPicture(base)) {
    return (saved as { url?: string } | null)?.url || base;
  }
  if (typeof base === "string") return typeof saved === "string" ? saved : "";
  if (typeof base === "number") return typeof saved === "number" ? saved : base;
  if (Array.isArray(base)) return mergeList(base, saved);
  if (typeof base === "object" && base !== null) {
    return mergeRow(base as Row, base as Row, saved as Row | null);
  }
  return base;
}

function mergeList(base: unknown[], saved: unknown): unknown {
  if (!Array.isArray(saved)) return base;
  if (typeof base[0] === "string") {
    return saved.map((row) => row?.text).filter(Boolean);
  }
  const rows = base as Row[];
  const shape = rowShape(rows);
  // A new row has no original: it starts with the first one's design.
  return saved.map((row) =>
    mergeRow(rows[row.original] ?? rows[0], shape, row),
  );
}

function mergeRow(original: Row, shape: Row, saved: Row | null): Row {
  const result = { ...original };
  for (const [key, value] of Object.entries(shape)) {
    if (isDesign(key, value)) continue;
    result[key] = merge(original[key] ?? value, saved?.[key]);
  }
  return result;
}
