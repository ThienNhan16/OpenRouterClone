"use client";

import { useState, useMemo } from "react";

import { Card, Input } from "@openroute/ui";

type FaqCategory = {
  title: string;
  items: { q: string; a: string }[];
};

export function FaqSearch({ categories }: { categories: FaqCategory[] }) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search.trim()) return categories;
    const term = search.toLowerCase();
    return categories
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (item) => item.q.toLowerCase().includes(term) || item.a.toLowerCase().includes(term)
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [categories, search]);

  return (
    <div className="space-y-6">
      <Input
        placeholder="Search frequently asked questions..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {filtered.length === 0 ? (
        <p className="py-8 text-center text-sm text-[color:var(--muted-foreground)]">
          No results found for &quot;{search}&quot;. Try a different search term.
        </p>
      ) : (
        <div className="space-y-8">
          {filtered.map((category) => (
            <section key={category.title} className="space-y-4">
              <h2 className="text-xl font-semibold">{category.title}</h2>
              <div className="grid gap-3">
                {category.items.map((item) => (
                  <Card key={item.q}>
                    <p className="font-semibold">{item.q}</p>
                    <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">{item.a}</p>
                  </Card>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
