/* The logo is always the file, never "lamba" set in Readex Pro. Reversed on Graphite. */
export function Logo({ variant = "horizontal", reversed = false, height = 24, alt = "Lamba" }: {
  variant?: "horizontal" | "symbol" | "symbol-small" | "stacked";
  reversed?: boolean;
  height?: number;
  alt?: string;
}) {
  const file = `/brand/lamba-${variant}${reversed ? "-reversed" : ""}.svg`;
  const ratio = { horizontal: 800.8 / 144, symbol: 1.5, "symbol-small": 1.5, stacked: 1 }[variant];
  return <img src={file} alt={alt} height={height} width={Math.round(height * ratio)} style={{ blockSize: height, inlineSize: "auto" }} />;
}
