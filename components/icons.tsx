import { SITE_NAME } from "@/lib/site";

const PATHS = {
  plus: "M12 5v14M5 12h14",
  check: "M5 12.5l4.5 4.5L19 7.5",
  back: "M15 5l-7 7 7 7",
  close: "M6 6l12 12M18 6L6 18",
  search: "M16.500 16.500L21 21M18.500 11a7.500 7.500 0 1 1-15 0a7.500 7.500 0 0 1 15 0Z",
  ruler: "M3 8h18v8H3ZM7 8v3M11 8v4M15 8v3M19 8v4",
};

export function Icon({ name, size = 20 }: { name: keyof typeof PATHS; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d={PATHS[name]} />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <svg aria-hidden="true" width="32" height="22" viewBox="0.5 5.5 31 21" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M16 7.805A9.6 9.6 0 0 1 16 24.195A9.6 9.6 0 0 1 16 7.805Z" fill="var(--blush)" stroke="none" />
        <circle cx="11" cy="16" r="9.6" />
        <circle cx="21" cy="16" r="9.6" />
      </svg>
      <span>{SITE_NAME}</span>
    </span>
  );
}
