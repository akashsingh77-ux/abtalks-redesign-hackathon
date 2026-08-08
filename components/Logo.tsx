export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 font-semibold tracking-tight ${className}`}>
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-accent text-[13px] font-bold text-accent-foreground">
        A
      </span>
      <span className="text-foreground">AB</span>
      <span className="text-accent">Talks</span>
    </span>
  );
}
