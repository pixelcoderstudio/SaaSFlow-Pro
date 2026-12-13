import { ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";
import type { Article } from "@/data/blog";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { cn } from "@/utils/cn";

export function BlogCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  if (featured) {
    return (
      <article className="group relative overflow-hidden rounded-[22px] border border-line bg-surface transition-all duration-300 hover:border-brand/35">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
          <Link
            to={`/blog/${article.slug}`}
            aria-label={`Read ${article.title}`}
            className="relative block overflow-hidden"
          >
            <ImageWithFallback
              src={article.image}
              alt={article.imageAlt}
              className="aspect-[16/10] h-full w-full lg:aspect-auto lg:min-h-[360px]"
              imageClassName="transition-transform duration-700 group-hover:scale-[1.04]"
              eager
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060a18]/70 via-transparent to-transparent" aria-hidden="true" />
            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#080B18]/65 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" aria-hidden="true" /> Featured read
            </span>
          </Link>
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-9">
            <div className="flex flex-wrap items-center gap-2 text-[10px]">
              <span className="rounded-full border border-brand/25 bg-brand/10 px-2.5 py-1 font-semibold text-brand-light">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1 text-muted">
                <CalendarDays className="h-3 w-3" aria-hidden="true" /> {article.date}
              </span>
              <span className="inline-flex items-center gap-1 text-muted">
                <Clock3 className="h-3 w-3" aria-hidden="true" /> {article.readTime}
              </span>
            </div>
            <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-[-0.035em] text-ink sm:text-3xl">
              <Link to={`/blog/${article.slug}`} className="transition-colors group-hover:text-brand-light">
                {article.title}
              </Link>
            </h2>
            <p className="mt-3 text-[13.5px] leading-6 text-muted">{article.excerpt}</p>
            <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5">
              <div className="flex items-center gap-2.5">
                <ImageWithFallback
                  src={article.author.avatar}
                  alt={`${article.author.name}, ${article.author.role}`}
                  className="h-8 w-8 rounded-full"
                  showIcon={false}
                />
                <div>
                  <p className="text-[11.5px] font-semibold text-ink">{article.author.name}</p>
                  <p className="text-[10px] text-muted">{article.author.role}</p>
                </div>
              </div>
              <Link
                to={`/blog/${article.slug}`}
                className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-brand-light transition-colors hover:text-ink"
              >
                Read article
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand/35 hover:shadow-[0_24px_50px_-30px_rgba(139,92,246,0.5)]">
      <Link to={`/blog/${article.slug}`} aria-label={`Read ${article.title}`} className="relative block overflow-hidden">
        <ImageWithFallback
          src={article.image}
          alt={article.imageAlt}
          className="aspect-[16/10] w-full"
          imageClassName="transition-transform duration-700 group-hover:scale-[1.05]"
          showIcon={false}
        />
        <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#080B18]/65 px-2.5 py-1 text-[9.5px] font-semibold tracking-wide text-white backdrop-blur-md">
          {article.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-3 text-[10px] text-muted">
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-3 w-3" aria-hidden="true" /> {article.date}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock3 className="h-3 w-3" aria-hidden="true" /> {article.readTime}
          </span>
        </div>
        <h3 className="mt-2.5 font-display text-[16px] leading-snug font-bold tracking-[-0.02em] text-ink">
          <Link to={`/blog/${article.slug}`} className="transition-colors group-hover:text-brand-light">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[12px] leading-5 text-muted">{article.excerpt}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <div className="flex min-w-0 items-center gap-2">
            <ImageWithFallback
              src={article.author.avatar}
              alt={article.author.name}
              className="h-6 w-6 shrink-0 rounded-full"
              showIcon={false}
            />
            <span className="truncate text-[10px] font-medium text-muted">{article.author.name}</span>
          </div>
          <span
            className={cn(
              "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 text-muted transition-all",
              "group-hover:border-brand/30 group-hover:bg-brand/10 group-hover:text-brand-light",
            )}
            aria-hidden="true"
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
