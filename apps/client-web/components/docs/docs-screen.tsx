"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { CodeBlock, SectionHeading } from "@openroute/ui";
import type { DocNavNode } from "@openroute/types";
import { Button } from "@openroute/ui";

import { useDocPageQuery, useDocTreeQuery } from "@/hooks/use-public-queries";
import { QueryState } from "@/components/query-state";

const DOC_TABS = [
  { label: "Docs", href: "/docs", prefix: "docs" },
  { label: "API Reference", href: "/docs/getting-started/quickstart", prefix: "api-reference" },
  { label: "SDK Reference", href: "/docs/sdk", prefix: "sdk" },
] as const;

function flattenTree(nodes: DocNavNode[]): { title: string; slug: string }[] {
  const result: { title: string; slug: string }[] = [];
  for (const node of nodes) {
    result.push({ title: node.title, slug: node.slug.join("/") });
    if (node.children) result.push(...flattenTree(node.children));
  }
  return result;
}

type DocsScreenProps = {
  slug: string[];
};

export function DocsScreen({ slug }: DocsScreenProps) {
  const treeQuery = useDocTreeQuery();
  const pageQuery = useDocPageQuery(slug);
  const currentPath = slug.join("/");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const flatPages = useMemo(() => (treeQuery.data ? flattenTree(treeQuery.data) : []), [treeQuery.data]);
  const currentIndex = flatPages.findIndex((p) => p.slug === currentPath);
  const prevPage = currentIndex > 0 ? flatPages[currentIndex - 1] : null;
  const nextPage = currentIndex >= 0 && currentIndex < flatPages.length - 1 ? flatPages[currentIndex + 1] : null;

  return (
    <div className="space-y-6">
      {/* Top tabs */}
      <nav className="flex gap-1 border-b border-[color:var(--border-soft)] pb-0">
        {DOC_TABS.map((tab) => (
          <Link
            key={tab.prefix}
            className={`border-b-2 px-4 py-2 text-sm font-medium transition ${
              slug[0] === tab.prefix || (tab.prefix === "docs" && !["api-reference", "sdk"].includes(slug[0]))
                ? "border-[color:var(--accent-500)] text-[color:var(--accent-500)]"
                : "border-transparent text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)]"
            }`}
            href={tab.href}
          >
            {tab.label}
          </Link>
        ))}
      </nav>

      <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)_220px]">
      {/* Mobile sidebar toggle */}
      <div className="lg:hidden">
        <Button onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)} variant="secondary">
          {mobileSidebarOpen ? "Hide docs nav" : "Show docs nav"}
        </Button>
      </div>

      <QueryState error={treeQuery.error} isError={treeQuery.isError} isPending={treeQuery.isPending}>
        <aside className={`rounded-[28px] border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] p-5 ${mobileSidebarOpen ? "block" : "hidden lg:block"}`}>
          <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--muted-foreground)]">Docs tree</p>
          <nav className="mt-5 grid gap-1 text-sm">
            {treeQuery.data?.map((section) => (
              <CollapsibleSection key={section.title} currentPath={currentPath} onNavigate={() => setMobileSidebarOpen(false)} section={section} />
            ))}
          </nav>
        </aside>
      </QueryState>

      <QueryState error={pageQuery.error} isError={pageQuery.isError} isPending={pageQuery.isPending}>
        {pageQuery.data ? (
          <article className="space-y-8 rounded-[28px] border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] p-6">
            <SectionHeading eyebrow="Docs" title={pageQuery.data.title} description={pageQuery.data.summary} />
            {pageQuery.data.sections.map((section) => (
              <section key={section.id} className="space-y-4" id={section.id}>
                <h3 className="group text-2xl font-semibold">
                  <a className="invisible group-hover:visible text-[color:var(--muted-foreground)]" href={`#${section.id}`}>#</a>{" "}
                  {section.title}
                </h3>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-7 text-[color:var(--muted-foreground)]">
                    {paragraph}
                  </p>
                ))}
                {section.code ? (
                  <CodeBlock label={section.code.label} language={section.code.language} value={section.code.value} />
                ) : null}
              </section>
            ))}

            {/* Prev / Next navigation */}
            {(prevPage || nextPage) ? (
              <div className="flex items-center justify-between border-t border-[color:var(--border-soft)] pt-6">
                {prevPage ? (
                  <Link className="flex items-center gap-1 text-sm text-[color:var(--muted-foreground)] transition hover:text-[color:var(--foreground)]" href={`/docs/${prevPage.slug}`}>
                    <ChevronLeft className="size-4" />
                    {prevPage.title}
                  </Link>
                ) : <span />}
                {nextPage ? (
                  <Link className="flex items-center gap-1 text-sm text-[color:var(--muted-foreground)] transition hover:text-[color:var(--foreground)]" href={`/docs/${nextPage.slug}`}>
                    {nextPage.title}
                    <ChevronRight className="size-4" />
                  </Link>
                ) : <span />}
              </div>
            ) : null}
          </article>
        ) : null}
      </QueryState>

      <QueryState error={pageQuery.error} isError={pageQuery.isError} isPending={pageQuery.isPending}>
        <aside className="rounded-[28px] border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] p-5">
          <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--muted-foreground)]">On this page</p>
          <div className="mt-5 grid gap-3 text-sm text-[color:var(--muted-foreground)]">
            {pageQuery.data?.tableOfContents.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </div>
        </aside>
      </QueryState>
    </div>
    </div>
  );
}

function isAncestor(section: DocNavNode, currentPath: string): boolean {
  if (section.slug.join("/") === currentPath) return true;
  return section.children?.some((child) => isAncestor(child, currentPath)) ?? false;
}

function CollapsibleSection({ section, currentPath, depth = 0, onNavigate }: { section: DocNavNode; currentPath: string; depth?: number; onNavigate?: () => void }) {
  const hasChildren = section.children && section.children.length > 0;
  const isActive = section.slug.join("/") === currentPath;
  const shouldAutoExpand = isAncestor(section, currentPath);
  const [open, setOpen] = useState(shouldAutoExpand);

  if (!hasChildren) {
    return (
      <Link
        className={`block rounded-lg py-1.5 pl-${3 + depth * 3} pr-2 transition ${
          isActive
            ? "bg-[color:var(--accent-500)]/10 font-semibold text-[color:var(--accent-500)]"
            : "text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)]"
        }`}
        href={`/docs/${section.slug.join("/")}`}
        onClick={onNavigate}
      >
        {section.title}
      </Link>
    );
  }

  return (
    <div>
      <button
        className={`flex w-full items-center gap-2 rounded-lg py-1.5 pl-${3 + depth * 3} pr-2 text-left font-semibold transition hover:text-[color:var(--foreground)] ${
          isActive ? "text-[color:var(--accent-500)]" : ""
        }`}
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" && !open) setOpen(true);
          if (e.key === "ArrowLeft" && open) setOpen(false);
        }}
        type="button"
      >
        <span className={`inline-block text-xs transition-transform ${open ? "rotate-90" : ""}`}>▸</span>
        {section.title}
      </button>
      {open ? (
        <div className="mt-0.5">
          {section.children!.map((child) => (
            <CollapsibleSection key={child.slug.join("/")} currentPath={currentPath} depth={depth + 1} onNavigate={onNavigate} section={child} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
