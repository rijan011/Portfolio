/**
 * Letter-by-letter roll on hover (Casa Momo nav).
 * Screen readers get the plain text once; the animated glyphs are hidden from them.
 * The parent link/button needs the `roll-host` class.
 */
export function RollText({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="roll" aria-hidden="true">
        {Array.from(text).map((ch, i) => {
          const c = ch === " " ? " " : ch;
          return (
            <span key={i} className="roll-char" data-c={c} style={{ "--i": i } as React.CSSProperties}>
              {c}
            </span>
          );
        })}
      </span>
    </>
  );
}
