import { ArrowRight, Check, Globe2, Heart, MapPin, Quote, Sparkles, Users } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { ABOUT_STATS, CULTURE_POINTS, MILESTONES, MISSION_VISION, TEAM, VALUES } from "@/data/about";
import { IMAGES } from "@/data/images";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { StatsBand } from "@/components/StatsBand";
import { CTASection } from "@/components/CTASection";

const scrollTo = (id: string) => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
};

export function About() {
  usePageMeta(
    "About",
    "Meet the team behind SaaSFlow. Read our story, mission, values and timeline. Team names and company details are editable demo content in this template.",
  );

  return (
    <>
      <PageHero
        eyebrow="About SaaSFlow"
        title={
          <>
            The calm behind
            <br />
            <span className="gradient-text">the momentum.</span>
          </>
        }
        description="We are a small, independent team building a more thoughtful operating layer for ambitious companies. Less noise, more clarity — and enough craft to make it a pleasure."
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button size="lg" icon={ArrowRight} onClick={() => scrollTo("story")}>
            Read our story
          </Button>
          <Button size="lg" variant="secondary" icon={Users} iconPosition="left" onClick={() => scrollTo("team")}>
            Meet the team
          </Button>
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-brand-light" aria-hidden="true" /> San Francisco · Remote-first
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Globe2 className="h-3.5 w-3.5 text-brand-light" aria-hidden="true" /> Team across 12 time zones
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Heart className="h-3.5 w-3.5 text-brand-light" aria-hidden="true" /> Independent since 2019
          </span>
        </div>
      </PageHero>

      {/* Story */}
      <section id="story" className="shell scroll-mt-28 py-12 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal className="relative order-2 lg:order-1">
            <div className="pointer-events-none absolute -inset-3 rounded-[28px] bg-brand/10 blur-2xl" aria-hidden="true" />
            <div className="relative">
              <ImageWithFallback
                src={IMAGES.studio}
                alt="The SaaSFlow founding team collaborating in a bright, modern workspace"
                className="aspect-[4/3] rounded-[22px] border border-line shadow-[0_35px_80px_-40px_rgba(2,6,23,0.65)]"
                eager
              />
              <span className="absolute top-4 right-4 rounded-full border border-white/20 bg-[#080B18]/65 px-3 py-1.5 text-[9.5px] font-semibold tracking-wide text-white backdrop-blur-md">
                Our studio · demo photo
              </span>
              <div className="absolute -bottom-6 left-4 hidden items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 shadow-[0_20px_45px_-20px_rgba(2,6,23,0.6)] sm:flex lg:-left-5">
                <div className="flex -space-x-2">
                  {[TEAM[0], TEAM[1], TEAM[2]].map((member) => (
                    <ImageWithFallback
                      key={member.name}
                      src={member.image}
                      alt=""
                      className="h-8 w-8 rounded-full border-2 border-surface"
                      showIcon={false}
                    />
                  ))}
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-ink">The founding chapter</p>
                  <p className="text-[9.5px] text-muted">A spreadsheet, a hunch and a lot of care.</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Our story"
              eyebrowIcon={Sparkles}
              align="left"
              title={
                <>
                  Built from a <span className="gradient-text">simple frustration.</span>
                </>
              }
              className="max-w-lg"
            />
            <div className="mt-5 space-y-4 text-[14px] leading-7 text-muted">
              <p>
                In 2019, our founders were spending more time assembling a weekly metrics update than using it to make a
                decision. The data was everywhere; the clarity was nowhere.
              </p>
              <p>
                They built a small internal dashboard for one question: “How is the product actually doing?” It became
                the seed of SaaSFlow — a place where product, revenue and customer signals could finally be read
                together.
              </p>
              <p>
                Six years later, thousands of teams use that same idea. We are still independent, still remote-first and
                still unreasonably particular about the little details.{" "}
                <span className="font-medium text-ink">Demo storyline for template preview.</span>
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button variant="secondary" icon={ArrowRight} to="/blog">
                Read from the team
              </Button>
              <div className="text-[11px] leading-5 text-muted">
                <span className="font-semibold text-ink">Maya Chen & Daniel Foster</span>
                <br />
                Co-founders, SaaSFlow
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="shell py-14 sm:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Mission & vision"
            eyebrowIcon={Heart}
            title={
              <>
                A clear point of view, <span className="gradient-text">held gently.</span>
              </>
            }
            description="We know what we are building toward, but we hold our roadmap with an open hand. Customers shape the path."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {MISSION_VISION.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.07}>
              <article className="group relative h-full overflow-hidden rounded-[22px] border border-line bg-surface p-6 sm:p-8">
                <div
                  className="pointer-events-none absolute -top-20 -right-16 h-48 w-48 rounded-full bg-brand/12 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.16em] text-brand-light uppercase">{item.label}</p>
                    <h3 className="mt-3 max-w-sm font-display text-2xl leading-tight font-extrabold tracking-[-0.035em] text-ink">
                      {item.title}
                    </h3>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-brand-light">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <p className="relative mt-4 text-[13.5px] leading-6 text-muted">{item.description}</p>
                <ul className="relative mt-5 flex flex-wrap gap-2">
                  {item.points.map((point) => (
                    <li key={point} className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-2.5 py-1.5 text-[10.5px] text-muted">
                      <Check className="h-3 w-3 text-success" aria-hidden="true" /> {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-line bg-surface-2/40 py-14 sm:py-16">
        <div className="shell">
          <div className="mx-auto max-w-5xl">
            <Reveal className="mb-7 text-center">
              <p className="text-[10px] font-bold tracking-[0.18em] text-muted uppercase">SaaSFlow by the numbers</p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
                The figures we would put on a poster — all illustrative template metrics, ready to replace with your own.
              </p>
            </Reveal>
            <StatsBand stats={ABOUT_STATS} />
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="shell scroll-mt-28 py-16 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="The people"
            eyebrowIcon={Users}
            title={
              <>
                Small team. <span className="gradient-text">Big ownership.</span>
              </>
            }
            description="Designers, engineers and customer people who care about the last five percent. These four profiles are fictional demo content."
          />
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member, index) => (
            <Reveal key={member.name} delay={index * 0.06}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand/35">
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={member.image}
                    alt={`${member.name}, ${member.role} — demo team profile`}
                    className="aspect-[4/5] w-full"
                    imageClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080b18]/70 via-transparent to-transparent" aria-hidden="true" />
                  <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[8.5px] font-semibold text-white backdrop-blur-md">
                    {member.department}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-[15px] font-bold text-ink">{member.name}</h3>
                  <p className="mt-0.5 text-[10px] font-semibold tracking-[0.04em] text-brand-light uppercase">{member.role}</p>
                  <p className="mt-2.5 text-[11.5px] leading-5 text-muted">{member.bio}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="relative overflow-hidden border-y border-line bg-surface-2/40 py-16 sm:py-24">
        <div className="bg-dots pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" aria-hidden="true" />
        <div className="shell relative">
          <Reveal>
            <SectionHeading
              eyebrow="Our values"
              eyebrowIcon={Sparkles}
              title={
                <>
                  The beliefs behind <span className="gradient-text">the behaviour.</span>
                </>
              }
              description="Not aspirational words on a wall. Four principles we use to make the small decisions that add up."
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.05}>
                <article className="card-hover h-full rounded-2xl border border-line bg-surface p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-brand/8 text-brand-light">
                    <value.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-[14px] font-bold text-ink">{value.title}</h3>
                  <p className="mt-2 text-[11.5px] leading-5 text-muted">{value.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="shell py-16 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Our timeline"
            eyebrowIcon={Globe2}
            title={
              <>
                A few chapters <span className="gradient-text">we are proud of.</span>
              </>
            }
            description="The milestones that shaped the product. Dates and events are illustrative template content."
          />
        </Reveal>

        <ol className="relative mx-auto mt-12 max-w-4xl">
          <div className="absolute top-2 bottom-2 left-[15px] w-px bg-gradient-to-b from-brand/60 via-brand/30 to-cyan/40 lg:left-1/2" aria-hidden="true" />
          {MILESTONES.map((milestone, index) => (
            <li key={milestone.year} className="relative pb-8 pl-10 last:pb-0 lg:grid lg:grid-cols-2 lg:gap-14 lg:pb-10 lg:pl-0">
              <span
                className="absolute top-2 left-[8px] z-10 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 border-page bg-brand shadow-[0_0_0_4px_rgba(139,92,246,0.12)] lg:left-1/2 lg:-translate-x-1/2"
                aria-hidden="true"
              />
              <Reveal
                delay={0.04}
                className={
                  index % 2 === 0
                    ? "lg:col-start-1 lg:pr-2 lg:text-right"
                    : "lg:col-start-2 lg:pl-2 lg:text-left"
                }
              >
                <article className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-brand/30">
                  <div className={`flex items-center gap-2 ${index % 2 === 0 ? "lg:justify-end" : ""}`}>
                    <span className="rounded-md border border-brand/20 bg-brand/10 px-2 py-1 font-display text-[10px] font-bold text-brand-light">
                      {milestone.year}
                    </span>
                    <span className="text-[9px] tracking-[0.12em] text-muted uppercase">Chapter {String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-[15px] font-bold text-ink">{milestone.title}</h3>
                  <p className="mt-1.5 text-[11.5px] leading-5 text-muted">{milestone.description}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Culture / careers */}
      <section id="careers" className="shell scroll-mt-28 pb-16 sm:pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[24px] border border-line bg-surface p-6 sm:p-10">
            <div className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-cyan/10 blur-[80px]" aria-hidden="true" />
            <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <span className="eyebrow border-cyan-500/20 bg-cyan/8 text-cyan-700 dark:text-cyan-300">
                  <Quote className="h-3.5 w-3.5" aria-hidden="true" /> Life at SaaSFlow
                </span>
                <h2 className="mt-4 text-2xl font-extrabold tracking-[-0.035em] text-ink sm:text-3xl">
                  The best work happens in a full life.
                </h2>
                <p className="mt-3 max-w-xl text-[13px] leading-6 text-muted">
                  We are a remote-first team that protects deep work, writes things down and believes good software
                  should leave people with more energy — not less. These culture details are placeholder demo content.
                </p>
                <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                  {CULTURE_POINTS.map((point) => (
                    <div key={point.label} className="rounded-xl border border-line bg-surface-2 p-3">
                      <point.icon className="h-4 w-4 text-brand-light" aria-hidden="true" />
                      <p className="mt-2 text-[11px] font-semibold text-ink">{point.label}</p>
                      <p className="mt-0.5 text-[9.5px] leading-4 text-muted">{point.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-line bg-surface-2 p-5">
                <p className="text-[10px] font-bold tracking-[0.14em] text-brand-light uppercase">Join the team</p>
                <p className="mt-2 font-display text-lg font-bold text-ink">We are always glad to meet thoughtful people.</p>
                <p className="mt-2 text-[11.5px] leading-5 text-muted">
                  This template does not include a jobs board. Add open roles here, or connect the button to your own
                  applicant tracking system.
                </p>
                <Button variant="secondary" className="mt-4" fullWidth to="/contact" icon={ArrowRight}>
                  Start a conversation
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <CTASection
        title="Come for the clarity. Stay for the calm."
        description="Experience the product, meet the thinking behind it and see whether SaaSFlow fits the way your team wants to work."
        secondaryLabel="Explore features"
        secondaryTo="/features"
      />
    </>
  );
}
