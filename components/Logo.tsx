export function Logo({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M8 18h48v8H40v6h10v8H40v4h8v6H16v-6h8V40H16v-8h8v-6H8z" />
    </svg>
  );
}
