const doodles = {
  tulip: (
    <>
      <path d="M15.1 13.2c-3.5 1.3-7.4-.8-8.2-4.7 3.5-.3 6.3 1.3 7.3 4.1-.6-3.5.8-6.1 3.4-7.8 2.4 2.9 2.1 6.9-.9 9.2" />
      <path d="M14.2 13.7c.1 3.3-.1 5.4-.4 7.1m0-3.3c-1.1-1.2-2-1.8-3.4-2.1m3.5 3c1-1.3 2-2 3.4-2.5" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3.5c.7 5 2.5 6.8 7.5 7.5-5 .7-6.8 2.5-7.5 7.5-.7-5-2.5-6.8-7.5-7.5 5-.7 6.8-2.5 7.5-7.5Z" />
      <path d="M20 2v4m-2-2h4M4 17v5m-2.5-2.5h5" />
    </>
  ),
  scribble: <path d="M3 13c3.2-7 4.4 8 7.7 1.1 3.1-6.5 4.4 5.6 7.1-.8 1-2.4 2.2-3.5 3.2-3.5" />,
  ticket: (
    <>
      <path d="M4.5 6.5h15a1.8 1.8 0 0 1 1.8 1.8v2a2.4 2.4 0 0 0 0 4.6v2a1.8 1.8 0 0 1-1.8 1.8h-15a1.8 1.8 0 0 1-1.8-1.8v-2a2.4 2.4 0 0 0 0-4.6v-2a1.8 1.8 0 0 1 1.8-1.8Z" />
      <path d="M14 7v2m0 2v2m0 2v2" />
    </>
  ),
};

export default function Doodle({ kind = "spark", className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
    >
      {doodles[kind] ?? doodles.spark}
    </svg>
  );
}
