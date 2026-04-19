type CodeBlockProps = {
  label: string;
  language: string;
  value: string;
};

export function CodeBlock({ label, language, value }: CodeBlockProps) {
  return (
    <div className="overflow-hidden rounded-[26px] border border-[color:var(--border-soft)] bg-[color:var(--code-bg)]">
      <div className="flex items-center justify-between border-b border-[color:var(--code-border)] px-4 py-3 text-xs uppercase tracking-[0.22em] text-[color:var(--code-muted)]">
        <span>{label}</span>
        <span>{language}</span>
      </div>
      <pre className="overflow-x-auto p-4 text-sm leading-7 text-[color:var(--code-foreground)]">
        <code>{value}</code>
      </pre>
    </div>
  );
}
