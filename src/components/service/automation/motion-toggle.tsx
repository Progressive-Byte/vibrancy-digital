import type { Motion } from "@/lib/automation-page";

const options: { value: Motion; label: string }[] = [
  { value: "sales", label: "Sales-led" },
  { value: "product", label: "Product-led" },
];

export function MotionToggle({
  value,
  onChange,
  className = "",
}: {
  value: Motion;
  onChange: (value: Motion) => void;
  className?: string;
}) {
  return (
    <div
      className={`au-toggle ${className}`}
      role="group"
      aria-label="How you sell"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
