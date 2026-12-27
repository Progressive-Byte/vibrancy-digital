/** How many decimals a number is written with: 4.2 has one. */
export function decimalsOf(value: number) {
  return String(value).split(".")[1]?.length ?? 0;
}
