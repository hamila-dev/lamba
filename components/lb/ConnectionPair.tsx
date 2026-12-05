// The Interlock: two people drawn as the logo's two L's. "met" = 6px apart, "connected" = closed, B lit.
const PATH_A = "M0.00 18.00A18 18 0 0 1 18.00 0.00L51.00 0.00A8 8 0 0 1 59.00 8.00L59.00 47.00A22 22 0 0 0 81.00 69.00L111.00 69.00A12 12 0 0 1 123.00 81.00L123.00 110.00A18 18 0 0 1 105.00 128.00L18.00 128.00A18 18 0 0 1 0.00 110.00Z";
const PATH_B = "M69.00 8.00A8 8 0 0 1 77.00 0.00L174.00 0.00A18 18 0 0 1 192.00 18.00L192.00 110.00A18 18 0 0 1 174.00 128.00L151.00 128.00A18 18 0 0 1 133.00 110.00L133.00 81.00A22 22 0 0 0 111.00 59.00L81.00 59.00A12 12 0 0 1 69.00 47.00Z";

export function ConnectionPair({
  state = "met",
  a = "",
  b = "",
  size = "md",
  label,
  className = "",
}: {
  state?: "met" | "connected";
  a?: string;
  b?: string;
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}) {
  const cls = `lb-pair${size === "lg" ? " lb-pair--lg" : ""}${size === "sm" ? " lb-pair--sm" : ""} ${className}`.trim();
  return (
    <span className={cls} data-state={state} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <svg viewBox="0 0 192 128" aria-hidden="true">
        <g className="lb-pair-shapes">
          <g className="lb-pair-a">
            <path d={PATH_A} />
            {a ? <text x="40" y="114" textAnchor="middle">{a.slice(0, 1)}</text> : null}
          </g>
          <g className="lb-pair-b">
            <path d={PATH_B} />
            {b ? <text x="152" y="44" textAnchor="middle">{b.slice(0, 1)}</text> : null}
          </g>
        </g>
      </svg>
    </span>
  );
}
