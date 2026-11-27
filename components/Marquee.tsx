// Infinitely scrolling strip. The content is rendered twice so the loop is
// seamless; the copy is hidden from screen readers.
export default function Marquee({
  children,
  className = "",
  reverse = false,
  speed = 40,
}: {
  children: React.ReactNode;
  className?: string;
  reverse?: boolean;
  speed?: number;
}) {
  return (
    <div
      className={`marquee ${reverse ? "reverse" : ""} ${className}`.trim()}
      style={{ "--speed": `${speed}s` } as React.CSSProperties}
    >
      <div className="marquee-track">
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
