/** Form pieces shared by the free tools. */
export const field =
  "mt-2 block w-full rounded-lg border border-line bg-surface/60 px-4 py-3 text-fg placeholder:text-fg-faint " +
  "transition-colors hover:border-fg/30 focus:border-terra focus:outline-none focus-visible:ring-2 focus-visible:ring-terra/50 aria-[invalid=true]:border-terra";
export const label = "block text-[0.9375rem] font-medium";
export const hint = "mt-2 text-sm text-fg-faint";
export const button =
  "inline-flex min-h-11 items-center justify-center rounded-[5px] bg-fg px-4 text-[0.9375rem] text-bg transition-colors hover:bg-terra disabled:pointer-events-none disabled:opacity-40";
export const buttonQuiet =
  "inline-flex min-h-11 items-center justify-center rounded-[5px] px-4 text-[0.9375rem] text-fg ring-1 ring-fg/20 transition-colors hover:bg-fg/[0.06] hover:ring-fg/35 disabled:pointer-events-none disabled:opacity-40";

export function Choice<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: { v: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className={label}>{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.v}
            className="cursor-pointer rounded-full border border-line px-4 py-2 text-sm text-fg-dim transition-colors has-[:checked]:border-terra has-[:checked]:text-fg has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-terra hover:border-fg/40"
          >
            <input type="radio" name={name} value={o.v} checked={value === o.v} onChange={() => onChange(o.v)} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
