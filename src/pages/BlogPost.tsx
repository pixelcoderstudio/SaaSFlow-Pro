import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Copy,
  Flame,
  Lightbulb,
  Link2,
  List,
  Share2,
  Sparkles,
  ThumbsUp,
  Type,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ARTICLES, getArticleBySlug, getRelatedArticles } from "@/data/blog";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useReadingProgress } from "@/hooks/useReadingProgress";
import { useUI } from "@/context/UIContext";
import { BlogCard } from "@/components/BlogCard";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { NotFound } from "@/pages/NotFound";
import { cn } from "@/utils/cn";

export function BlogPost() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);
  usePageMeta(article?.title ?? "Article not found", article?.excerpt);
  const { showToast } = useUI();
  const [activeSection, setActiveSection] = useState(article?.content[0]?.id ?? "");
  const [copied, setCopied] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [selectedReaction, setSelectedReaction] = useState<string | null>(null);
  const readingProgress = useReadingProgress();

  useEffect(() => {
    if (!article) return;
    const sections = article.content
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => Boolean(element));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-110px 0px -65% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [article]);

  useEffect(() => {
    if (article) {
      setActiveSection(article.content[0]?.id ?? "");
      setSelectedReaction(null);
    }
  }, [article]);

  if (!article) {
    return <NotFound />;
  }

  const related = getRelatedArticles(article);
  const currentIndex = ARTICLES.findIndex((item) => item.slug === article.slug);
  const prevArticle = currentIndex > 0 ? ARTICLES[currentIndex - 1] : null;
  const nextArticle = currentIndex >= 0 && currentIndex < ARTICLES.length - 1 ? ARTICLES[currentIndex + 1] : null;

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  const copyLink = async () => {
    const url = window.location.href;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = url;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      showToast("Article link copied to your clipboard.", "success");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      showToast("Your browser blocked the clipboard. Copy the URL from the address bar instead.", "error");
    }
  };

  const shareNative = async () => {
    if (!navigator.share) {
      await copyLink();
      return;
    }
    try {
      await navigator.share({ title: article.title, text: article.excerpt, url: window.location.href });
    } catch (error) {
      if ((error as DOMException)?.name !== "AbortError") {
        showToast("Native sharing was unavailable. Copy the link instead.", "info");
      }
    }
  };

  const shareX = `https://x.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(window.location.href)}`;
  const shareLinkedIn = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`;

  return (
    <article>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[72] h-[3px] bg-line/60"
      >
        <div
          className="h-full bg-[linear-gradient(90deg,#8b5cf6,#a855f7_50%,#22d3ee)] shadow-[0_0_12px_rgba(139,92,246,0.7)] transition-[width] duration-150"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <header className="relative overflow-hidden pt-32 pb-10 sm:pt-36">
        <div className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" aria-hidden="true">
          <div className="bg-grid absolute inset-0 opacity-70" />
          <div className="absolute -top-32 left-1/2 h-80 w-[760px] max-w-[120vw] -translate-x-1/2 rounded-full bg-brand/20 blur-[110px]" />
        </div>
        <div className="shell relative">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-[10.5px] text-muted">
              <li>
                <Link to="/blog" className="inline-flex items-center gap-1 transition-colors hover:text-ink">
                  <ArrowLeft className="h-3 w-3" aria-hidden="true" /> Blog
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>{article.category}</li>
            </ol>
          </nav>

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-brand/25 bg-brand/10 px-2.5 py-1 text-[10px] font-semibold text-brand-light">
                {article.category}
              </span>
              {article.featured && (
                <span className="inline-flex items-center gap-1 rounded-full border border-cyan-500/25 bg-cyan/8 px-2.5 py-1 text-[10px] font-semibold text-cyan-700 dark:text-cyan-300">
                  <Sparkles className="h-3 w-3" aria-hidden="true" /> Editor&apos;s pick
                </span>
              )}
            </div>
            <h1 className="mt-4 text-[34px] leading-[1.08] font-extrabold tracking-[-0.045em] text-ink sm:text-5xl lg:text-[56px]">
              {article.title}
            </h1>
            <p className="mt-4 max-w-3xl text-[14.5px] leading-7 text-muted sm:text-base">{article.excerpt}</p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-5 border-y border-line py-4">
              <div className="flex items-center gap-3">
                <ImageWithFallback
                  src={article.author.avatar}
                  alt={`${article.author.name}, ${article.author.role}`}
                  className="h-10 w-10 rounded-full"
                  showIcon={false}
                />
                <div>
                  <p className="text-[12px] font-semibold text-ink">{article.author.name}</p>
                  <p className="text-[10px] text-muted">{article.author.role}</p>
                </div>
                <span className="mx-1 hidden h-7 w-px bg-line sm:block" aria-hidden="true" />
                <div className="hidden flex-col gap-0.5 text-[10px] text-muted sm:flex">
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays className="h-3 w-3" aria-hidden="true" /> {article.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock3 className="h-3 w-3" aria-hidden="true" /> {article.readTime}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="mr-1 hidden text-[9.5px] tracking-[0.1em] text-muted uppercase sm:block">Share</span>
                <button
                  type="button"
                  onClick={copyLink}
                  aria-label={copied ? "Link copied" : "Copy article link"}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-brand/35 hover:text-brand-light"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                </button>
                <button
                  type="button"
                  onClick={shareNative}
                  aria-label="Share this article using your device"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-brand/35 hover:text-brand-light"
                >
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <a
                  href={shareX}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Share on X"
                  className="inline-flex h-8 items-center justify-center rounded-lg border border-line bg-surface px-2.5 text-[10px] font-bold text-muted transition-colors hover:border-brand/35 hover:text-brand-light"
                >
                  X
                </a>
                <a
                  href={shareLinkedIn}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Share on LinkedIn"
                  className="inline-flex h-8 items-center justify-center rounded-lg border border-line bg-surface px-2.5 text-[10px] font-bold text-muted transition-colors hover:border-brand/35 hover:text-brand-light"
                >
                  in
                </a>
              </div>
            </div>
          </div>

          <div className="mt-7 overflow-hidden rounded-[22px] border border-line">
            <ImageWithFallback
              src={article.image}
              alt={article.imageAlt}
              className="aspect-[16/9] w-full sm:aspect-[16/7]"
              eager
            />
          </div>
        </div>
      </header>

      <div className="shell pb-16 sm:pb-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_276px] lg:gap-14">
          <div className="min-w-0 max-w-3xl">
            <div className="mb-8 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span key={tag} className="rounded-md border border-line bg-surface px-2.5 py-1.5 text-[10px] text-muted">
                  #{tag}
                </span>
              ))}
            </div>

            <div className={cn("prose-flow", largeText && "[&_p]:!text-[17.5px] [&_p]:!leading-8 [&_li]:!text-[17px]")}>
              {article.content.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-28">
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                  {section.bullets && (
                    <ul>
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                  {section.quote && (
                    <blockquote className="my-7 rounded-r-xl border-l-2 border-brand bg-brand/6 px-5 py-4">
                      <p className="!mb-0 text-[15px] leading-7 font-medium !text-ink italic">{section.quote}</p>
                    </blockquote>
                  )}
                </section>
              ))}
            </div>

            {/* Interactive Reader Reaction Bar */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface-2/60 px-5 py-4">
              <div>
                <p className="text-xs font-bold text-ink">Was this article worth your time?</p>
                <p className="text-[10.5px] text-muted">
                  {selectedReaction
                    ? "Thanks for the feedback — recorded in this session."
                    : "Click a reaction to let our editorial team know."}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Article reactions">
                {[
                  { id: "helpful", label: "Helpful", base: 42, icon: ThumbsUp },
                  { id: "insightful", label: "Insightful", base: 29, icon: Lightbulb },
                  { id: "practical", label: "Practical", base: 18, icon: Flame },
                ].map((reaction) => {
                  const active = selectedReaction === reaction.id;
                  return (
                    <button
                      key={reaction.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setSelectedReaction(active ? null : reaction.id);
                        if (!active) showToast(`Marked article as ${reaction.label.toLowerCase()}.`, "success");
                      }}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all",
                        active
                          ? "border-brand/50 bg-brand/15 text-ink"
                          : "border-line bg-surface text-muted hover:border-brand/30 hover:text-ink",
                      )}
                    >
                      <reaction.icon className={cn("h-3.5 w-3.5", active && "text-brand-light")} aria-hidden="true" />
                      <span>{reaction.label}</span>
                      <span className="text-[10px] text-brand-light">{reaction.base + (active ? 1 : 0)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center">
              <ImageWithFallback
                src={article.author.avatar}
                alt={article.author.name}
                className="h-12 w-12 shrink-0 rounded-xl"
                showIcon={false}
              />
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] font-semibold text-ink">{article.author.name}</p>
                <p className="text-[10px] text-brand-light">{article.author.role}</p>
                <p className="mt-1.5 text-[11px] leading-5 text-muted">{article.author.bio}</p>
              </div>
              <button
                type="button"
                onClick={copyLink}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 py-2 text-[10.5px] font-semibold text-muted transition-colors hover:border-brand/35 hover:text-ink"
              >
                <Link2 className="h-3.5 w-3.5" aria-hidden="true" /> Copy link
              </button>
            </div>

            {/* Previous / Next Article Cards */}
            {(prevArticle || nextArticle) && (
              <nav aria-label="Adjacent articles" className="mt-8 grid gap-3 sm:grid-cols-2">
                {prevArticle ? (
                  <Link
                    to={`/blog/${prevArticle.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-4 transition-all hover:border-brand/40"
                  >
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-[0.12em] text-muted uppercase">
                      <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
                      Previous article
                    </span>
                    <span className="mt-2 font-display text-sm font-bold text-ink transition-colors group-hover:text-brand-light">
                      {prevArticle.title}
                    </span>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}
                {nextArticle && (
                  <Link
                    to={`/blog/${nextArticle.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-4 text-right transition-all hover:border-brand/40"
                  >
                    <span className="inline-flex items-center justify-end gap-1 text-[10px] font-bold tracking-[0.12em] text-muted uppercase">
                      Next article
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                    <span className="mt-2 font-display text-sm font-bold text-ink transition-colors group-hover:text-brand-light">
                      {nextArticle.title}
                    </span>
                  </Link>
                )}
              </nav>
            )}

            <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-muted transition-colors hover:text-ink"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Back to all articles
              </Link>
              <Button to="/contact" size="sm" variant="secondary" icon={ArrowRight}>
                Suggest a topic
              </Button>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="rounded-2xl border border-line bg-surface p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="flex items-center gap-2 text-[10px] font-bold tracking-[0.12em] text-ink uppercase">
                  <List className="h-3.5 w-3.5 text-brand-light" aria-hidden="true" /> Table of contents
                </p>
                <button
                  type="button"
                  onClick={() => setLargeText((curr) => !curr)}
                  aria-pressed={largeText}
                  title="Toggle comfortable reading font size"
                  className={cn(
                    "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[9.5px] font-semibold transition-colors",
                    largeText
                      ? "border-brand/40 bg-brand/12 text-ink"
                      : "border-line bg-surface-2 text-muted hover:text-ink",
                  )}
                >
                  <Type className="h-3 w-3 text-brand-light" aria-hidden="true" />
                  {largeText ? "Large text" : "Standard"}
                </button>
              </div>
              <nav aria-label="Article table of contents" className="mt-3">
                <ul className="space-y-0.5 border-l border-line">
                  {article.content.map((section) => {
                    const active = activeSection === section.id;
                    return (
                      <li key={section.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveSection(section.id);
                            scrollToSection(section.id);
                          }}
                          aria-current={active ? "location" : undefined}
                          className={cn(
                            "-ml-px block w-full border-l py-1.5 pl-3 pr-2 text-left text-[11px] leading-5 transition-colors",
                            active
                              ? "border-brand font-medium text-ink"
                              : "border-transparent text-muted hover:border-line-strong hover:text-ink",
                          )}
                        >
                          {section.heading}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <div className="mt-4 rounded-xl border border-line bg-surface-2 p-3">
                <p className="text-[9.5px] text-muted">Reading progress</p>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line">
                  <div
                    className="h-full rounded-full bg-[linear-gradient(90deg,#8b5cf6,#22d3ee)] transition-all duration-150"
                    style={{ width: `${readingProgress}%` }}
                  />
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-2 text-[9px] text-muted">
                  <span>
                    {article.content.findIndex((section) => section.id === activeSection) + 1} of {article.content.length} sections
                  </span>
                  <span className="font-semibold text-brand-light">{readingProgress}%</span>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-brand/25 bg-[linear-gradient(150deg,rgba(139,92,246,0.14),rgba(16,22,42,0.05))] p-4">
              <Sparkles className="h-5 w-5 text-brand-light" aria-hidden="true" />
              <p className="mt-2.5 font-display text-sm font-bold text-ink">Enjoying this journal?</p>
              <p className="mt-1 text-[10.5px] leading-5 text-muted">
                Get the occasional thoughtful read. No noise, no growth hacks — just ideas worth keeping.
              </p>
              <Button to="/contact" size="sm" fullWidth className="mt-3">
                Join the conversation
              </Button>
            </div>
          </aside>
        </div>

        <section aria-labelledby="related-heading" className="mt-16 border-t border-line pt-10 sm:mt-20">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 text-[10px] font-bold tracking-[0.14em] text-muted uppercase">
                <Sparkles className="h-3.5 w-3.5 text-brand-light" aria-hidden="true" /> Keep reading
              </p>
              <h2 id="related-heading" className="mt-2 font-display text-2xl font-extrabold tracking-[-0.035em] text-ink sm:text-3xl">
                Related articles
              </h2>
            </div>
            <Button to="/blog" variant="secondary" size="sm" icon={ArrowRight} className="hidden sm:inline-flex">
              All articles
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((relatedArticle, index) => (
              <Reveal key={relatedArticle.slug} delay={index * 0.05}>
                <BlogCard article={relatedArticle} />
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
