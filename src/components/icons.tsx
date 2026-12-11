type IconProps = { className?: string };

export function Arrow({ className }: IconProps) {
  return (
    <svg className={className} width="0.82em" height="0.82em" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1.5 7h11M8 2.5 12.5 7 8 11.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function Check({ className }: IconProps) {
  return (
    <svg className={className} width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true">
      <path d="m1.5 6.5 4 4 9-9" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function Play({ className }: IconProps) {
  return (
    <svg className={className} width="13" height="16" viewBox="0 0 13 16" aria-hidden="true">
      <path d="M0 0v16l13-8z" fill="currentColor" />
    </svg>
  );
}

export function ShieldCheck({ className }: IconProps) {
  return (
    <svg className={className} width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M14 4 23 7.2v6.5c0 5-3.6 8.7-9 10.6-5.4-1.9-9-5.6-9-10.6V7.2L14 4Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="m10 14 2.8 2.8L18 11.6" stroke="currentColor" strokeWidth="1.9" />
    </svg>
  );
}
