import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/utils/cn";

export type Stat = { value: number; suffix?: string; prefix?: string; label: string; decimals?: number };

export function StatsBand({ stats, className }: { stats: Stat[]; className?: string }) {
  return (
    <div className={cn("grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-surface sm:grid-cols-4", className)}>
      {stats.map((stat, index) => (
        <Reveal
          key={stat.label}
          delay={index * 0.06}
          className={cn(
            "relative px-5 py-6 text-center sm:px-6 sm:py-7",
            index % 2 === 0 && "border-r border-line",
            index < 2 && "border-b border-line sm:border-b-0",
            index === 2 && "sm:border-r",
          )}
        >
          <p className="font-display text-2xl font-extrabold tracking-[-0.03em] text-ink sm:text-3xl">
            <Counter to={stat.value} suffix={stat.suffix} prefix={stat.prefix} decimals={stat.decimals ?? 0} />
          </p>
          <p className="mt-1 text-[10.5px] font-medium tracking-[0.04em] text-muted sm:text-[11.5px]">{stat.label}</p>
        </Reveal>
      ))}
    </div>
  );
}
