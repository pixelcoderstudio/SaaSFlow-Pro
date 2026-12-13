import { ArrowLeft, ArrowRight, ArrowUpDown, BookOpen, Filter, Search, Sparkles, X } from "lucide-react";
import { useMemo, useState } from "react";
import { ARTICLES, BLOG_CATEGORIES, FEATURED_ARTICLE, type BlogFilter } from "@/data/blog";
import { usePageMeta } from "@/hooks/usePageMeta";
import { PageHero } from "@/components/PageHero";
import { BlogCard } from "@/components/BlogCard";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/utils/cn";

const PAGE_SIZE = 6;

const categoryCounts = BLOG_CATEGORIES.reduce<Record<string, number>>((acc, category) => {
  acc[category] = category === "All" ? ARTICLES.length : ARTICLES.filter((article) => article.category === category).length;
  return acc;
}, {});

export function Blog() {
  usePageMeta(
    "Blog",
    "Insights on product, design, engineering and growth from the SaaSFlow team. Search, filter and explore nine demo articles included with this template.",
  );
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<BlogFilter>("All");
  const [sortBy, setSortBy] = useState<"newest" | "shortest" | "title">("newest");
  const [page, setPage] = useState(1);

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    const base = ARTICLES.filter((article) => {
      const matchesCategory = category === "All" || article.category === category;
      const matchesQuery =
        !normalizedQuery ||
        [article.title, article.excerpt, article.category, article.author.name, ...article.tags]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });

    return [...base].sort((a, b) => {
      if (sortBy === "shortest") {
        return Number.parseInt(a.readTime, 10) - Number.parseInt(b.readTime, 10);
      }
      if (sortBy === "title") {
        return a.title.localeCompare(b.title);
      }
      return b.dateISO.localeCompare(a.dateISO);
    });
  }, [category, normalizedQuery, sortBy]);

  const featuredContext = category === "All" && !normalizedQuery;
  const showFeatured = featuredContext && page === 1;
  const list = featuredContext ? filtered.filter((article) => article.slug !== FEATURED_ARTICLE.slug) : filtered;
  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  const pageArticles = list.slice(start, start + PAGE_SIZE);
  const hasFilters = Boolean(normalizedQuery) || category !== "All";

  const selectCategory = (next: BlogFilter) => {
    setCategory(next);
    setPage(1);
  };

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
    setPage(1);
  };

  const changePage = (next: number) => {
    const bounded = Math.min(Math.max(next, 1), totalPages);
    setPage(bounded);
    const element = document.getElementById("articles");
    if (element) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      element.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
  };

  return (
    <>
      <PageHero
        eyebrow="The SaaSFlow journal"
        title={
          <>
            Ideas for building
            <br />
            <span className="gradient-text">calmer, better software.</span>
          </>
        }
        description="Thoughtful writing on product, design, engineering and growth from the people building SaaSFlow. Practical, human and free of growth-hack theatre."
      >
        <div className="mx-auto max-w-xl">
          <div className="relative">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Search articles, topics or authors…"
              className="field h-12 rounded-xl pr-12 pl-11 text-sm shadow-[0_10px_35px_-20px_rgba(2,6,23,0.5)] [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setPage(1);
                }}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[10px] text-muted">
            <span>Popular:</span>
            {["Analytics", "Design systems", "PLG"].map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => {
                  setQuery(topic);
                  setCategory("All");
                  setPage(1);
                }}
                className="rounded-full border border-line bg-surface px-2.5 py-1 transition-colors hover:border-brand/35 hover:text-ink"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
      </PageHero>

      <section id="articles" className="shell scroll-mt-28 pb-16 sm:pb-24">
        <Reveal>
          <div className="flex flex-col gap-4 border-y border-line py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0" role="group" aria-label="Filter articles by category">
              <span className="mr-1 hidden items-center gap-1.5 text-[10px] font-semibold tracking-[0.08em] text-muted uppercase sm:inline-flex">
                <Filter className="h-3.5 w-3.5" aria-hidden="true" /> Filter
              </span>
              {BLOG_CATEGORIES.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => selectCategory(item)}
                  aria-pressed={category === item}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-medium transition-all",
                    category === item
                      ? "border-brand/40 bg-brand/12 text-ink"
                      : "border-line bg-surface text-muted hover:border-brand/25 hover:text-ink",
                  )}
                >
                  {item}
                  <span className={cn("text-[9px]", category === item ? "text-brand-light" : "text-muted/60")}>
                    {categoryCounts[item]}
                  </span>
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[10.5px] text-muted">
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1">
                <ArrowUpDown className="h-3 w-3 text-brand-light" aria-hidden="true" />
                <label htmlFor="blog-sort" className="sr-only">
                  Sort articles
                </label>
                <select
                  id="blog-sort"
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value as "newest" | "shortest" | "title");
                    setPage(1);
                  }}
                  className="bg-transparent text-[11px] font-semibold text-ink outline-none"
                >
                  <option value="newest" className="bg-surface text-ink">
                    Newest first
                  </option>
                  <option value="shortest" className="bg-surface text-ink">
                    Quickest read
                  </option>
                  <option value="title" className="bg-surface text-ink">
                    Title A–Z
                  </option>
                </select>
              </div>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-brand-light" aria-hidden="true" />
                {filtered.length} {filtered.length === 1 ? "article" : "articles"}
              </span>
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-semibold text-brand-light transition-colors hover:text-ink"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {showFeatured && (
          <Reveal className="mt-8">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 font-display text-[13px] font-bold text-ink">
                <Sparkles className="h-3.5 w-3.5 text-brand-light" aria-hidden="true" /> Editor&apos;s pick
              </h2>
              <span className="text-[10px] text-muted">Updated weekly · demo content</span>
            </div>
            <BlogCard article={FEATURED_ARTICLE} featured />
          </Reveal>
        )}

        {pageArticles.length > 0 ? (
          <>
            <div className="mt-10 flex items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold text-ink">
                  {showFeatured ? "Latest articles" : hasFilters ? "Search results" : "All articles"}
                </h2>
                <p className="mt-1 text-[11px] text-muted">
                  {hasFilters
                    ? `${filtered.length} ${filtered.length === 1 ? "match" : "matches"} for your current view`
                    : "Product thinking, engineering notes and a little craft."}
                </p>
              </div>
              <span className="hidden text-[10.5px] text-muted sm:block">
                Page {safePage} of {totalPages}
              </span>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pageArticles.map((article, index) => (
                <Reveal key={article.slug} delay={Math.min(index * 0.04, 0.2)}>
                  <BlogCard article={article} />
                </Reveal>
              ))}
            </div>
          </>
        ) : (
          <Reveal className="mt-10">
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line-strong bg-surface px-6 py-16 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/10 text-brand-light">
                <Search className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-lg font-bold text-ink">Nothing matched that search</h2>
              <p className="mt-2 max-w-sm text-[12.5px] leading-6 text-muted">
                Try another keyword or clear your filters. The library is only nine demo articles, so it is easy to be
                specific.
              </p>
              <Button className="mt-5" variant="secondary" onClick={resetFilters}>
                Clear all filters
              </Button>
            </div>
          </Reveal>
        )}

        {pageArticles.length > 0 && totalPages > 1 && (
          <nav aria-label="Blog pagination" className="mt-10 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => changePage(safePage - 1)}
              disabled={safePage === 1}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-[11px] font-medium text-muted transition-colors hover:border-brand/30 hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Previous
            </button>
            {Array.from({ length: totalPages }).map((_, index) => {
              const pageNumber = index + 1;
              return (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => changePage(pageNumber)}
                  aria-label={`Go to page ${pageNumber}`}
                  aria-current={safePage === pageNumber ? "page" : undefined}
                  className={cn(
                    "inline-flex h-9 w-9 items-center justify-center rounded-lg border text-[11px] font-semibold transition-colors",
                    safePage === pageNumber
                      ? "border-brand/40 bg-brand/12 text-ink"
                      : "border-line bg-surface text-muted hover:border-brand/30 hover:text-ink",
                  )}
                >
                  {pageNumber}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => changePage(safePage + 1)}
              disabled={safePage === totalPages}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-[11px] font-medium text-muted transition-colors hover:border-brand/30 hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </nav>
        )}
      </section>
    </>
  );
}
