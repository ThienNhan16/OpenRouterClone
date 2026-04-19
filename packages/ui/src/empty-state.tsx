type EmptyStateProps = {
  title: string;
  description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="rounded-[24px] border border-dashed border-[color:var(--border-strong)] bg-[color:var(--panel-muted)] px-6 py-10 text-center">
      <h3 className="text-lg font-semibold text-[color:var(--foreground)]">{title}</h3>
      <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">{description}</p>
    </div>
  );
}
