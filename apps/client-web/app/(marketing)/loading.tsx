export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="size-8 animate-spin rounded-full border-4 border-[color:var(--border-soft)] border-t-[color:var(--accent-500)]" />
    </div>
  );
}
