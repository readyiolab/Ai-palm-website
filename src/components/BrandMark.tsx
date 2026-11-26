import { cn } from "@/lib/utils";

export const BrandMark = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    aria-hidden="true"
    className={cn("h-10 w-10", className)}
  >
    <circle cx="24" cy="24" r="22.5" stroke="currentColor" strokeOpacity="0.55" />
    <circle cx="24" cy="24" r="17.5" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="1 4" />
    <path
      d="M18.5 30.5V20.2c0-1.1.8-2 1.8-2s1.8.9 1.8 2v-5.5c0-1.1.8-2 1.8-2s1.8.9 1.8 2v5-6c0-1.1.8-2 1.8-2s1.8.9 1.8 2v6-4.2c0-1.1.8-2 1.8-2s1.8.9 1.8 2V25l2-2.1c.8-.8 2-.8 2.7 0 .7.7.7 1.8 0 2.5l-5.6 7.1c-1.2 1.5-2.9 2.3-4.7 2.3h-2.1c-2.5 0-4.7-1.7-5.4-4.3Z"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="11" cy="15" r="1" fill="currentColor" />
  </svg>
);
