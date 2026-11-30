/** Mono depth label such as `05m · Bronze` (DESIGN.md 4.4). Decoration only. */
export default function DepthTag({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  return <p className={`depth-tag ${className}`}>{children}</p>;
}
