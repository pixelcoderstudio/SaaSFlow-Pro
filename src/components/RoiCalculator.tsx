import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Calculator, Check, Clock3, Sparkles, TrendingUp, Users } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/utils/cn";

type Preset = {
  label: string;
  teamSize: number;
  hourlyRate: number;
  hoursSaved: number;
};

const PRESETS: Preset[] = [
  { label: "Small team", teamSize: 8, hourlyRate: 55, hoursSaved: 4 },
  { label: "Growth team", teamSize: 25, hourlyRate: 75, hoursSaved: 6.5 },
  { label: "Scale-up", teamSize: 75, hourlyRate: 95, hoursSaved: 8 },
];

const WORK_WEEKS = 46;
const YEARLY_SEAT_PRICE = 23;

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

type SliderProps = {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  helper: string;
  onChange: (value: number) => void;
};

function CalculatorSlider({ id, label, value, min, max, step, display, helper, onChange }: SliderProps) {
  const percent = ((value - min) / (max - min)) * 100;

  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <label htmlFor={id} className="text-[11.5px] font-semibold text-ink">
          {label}
        </label>
        <span className="rounded-md border border-brand/25 bg-brand/10 px-2 py-0.5 font-display text-[11px] font-bold text-brand-light">
          {display}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-valuetext={display}
        className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full outline-none [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-brand [&::-moz-range-thumb]:shadow-[0_2px_8px_rgba(139,92,246,0.6)] [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-brand [&::-webkit-slider-thumb]:shadow-[0_2px_8px_rgba(139,92,246,0.6)]"
        style={{
          background: `linear-gradient(90deg, #8b5cf6 0%, #a855f7 ${percent}%, var(--line) ${percent}%, var(--line) 100%)`,
        }}
      />
      <p className="mt-1.5 text-[9.5px] leading-4 text-muted">{helper}</p>
    </div>
  );
}

export function RoiCalculator() {
  const [teamSize, setTeamSize] = useState(25);
  const [hourlyRate, setHourlyRate] = useState(75);
  const [hoursSaved, setHoursSaved] = useState(6.5);
  const reducedMotion = useReducedMotion();

  const annualHours = teamSize * hoursSaved * WORK_WEEKS;
  const annualValue = annualHours * hourlyRate;
  const annualCost = teamSize * YEARLY_SEAT_PRICE * 12;
  const roiMultiple = annualCost > 0 ? annualValue / annualCost : 0;
  const paybackDays = annualValue > 0 ? Math.max(1, Math.ceil(annualCost / (annualValue / 365))) : 0;
  const netValue = annualValue - annualCost;
  const maxBar = Math.max(annualValue, annualCost, 1);

  const activePreset = PRESETS.find(
    (preset) =>
      preset.teamSize === teamSize && preset.hourlyRate === hourlyRate && preset.hoursSaved === hoursSaved,
  );

  const applyPreset = (preset: Preset) => {
    setTeamSize(preset.teamSize);
    setHourlyRate(preset.hourlyRate);
    setHoursSaved(preset.hoursSaved);
  };

  return (
    <section id="roi" className="shell scroll-mt-28 py-16 sm:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Interactive value model"
          eyebrowIcon={Calculator}
          title={
            <>
              See what your team could <span className="gradient-text">get back.</span>
            </>
          }
          description="Move the sliders to model the value of fewer manual hours. This is an illustrative calculator — not a financial guarantee — and every number stays in your browser."
        />
      </Reveal>

      <div className="mt-10 grid gap-5 lg:grid-cols-[0.92fr_1.08fr] lg:gap-7">
        <Reveal delay={0.05}>
          <div className="flex h-full flex-col rounded-[22px] border border-line bg-surface p-5 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold tracking-[0.14em] text-muted uppercase">Your assumptions</p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-ink">Shape the scenario</h3>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand/10 text-brand-light">
                <Calculator className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  aria-pressed={activePreset?.label === preset.label}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[10.5px] font-semibold transition-all",
                    activePreset?.label === preset.label
                      ? "border-brand/40 bg-brand/12 text-ink"
                      : "border-line bg-surface-2 text-muted hover:border-brand/25 hover:text-ink",
                  )}
                >
                  {activePreset?.label === preset.label && <Check className="h-3 w-3 text-brand-light" aria-hidden="true" />}
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="mt-6 space-y-6">
              <CalculatorSlider
                id="roi-team-size"
                label="People in your team"
                value={teamSize}
                min={2}
                max={200}
                step={1}
                display={`${teamSize} people`}
                helper="Everyone who would use the workspace regularly."
                onChange={setTeamSize}
              />
              <CalculatorSlider
                id="roi-hourly-rate"
                label="Average hourly cost"
                value={hourlyRate}
                min={30}
                max={200}
                step={5}
                display={`$${hourlyRate} / hr`}
                helper="A rough blended cost per person, per hour."
                onChange={setHourlyRate}
              />
              <CalculatorSlider
                id="roi-hours-saved"
                label="Hours saved per person / week"
                value={hoursSaved}
                min={1}
                max={12}
                step={0.5}
                display={`${hoursSaved} hrs`}
                helper="Reports, handoffs and manual data gathering."
                onChange={setHoursSaved}
              />
            </div>

            <div className="mt-auto flex items-start gap-2.5 rounded-xl border border-line bg-surface-2 pt-3.5 pb-3 pr-3 pl-3.5">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-light" aria-hidden="true" />
              <p className="text-[10px] leading-5 text-muted">
                Assumes 46 working weeks and the Professional yearly rate of $23 per seat per month. Replace these
                assumptions with your own numbers when you customize the template.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative h-full overflow-hidden rounded-[22px] border border-white/10 bg-[#0a0f21] p-5 text-white shadow-[0_40px_100px_-45px_rgba(2,6,23,0.85)] sm:p-7">
            <div
              className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-brand/25 blur-[90px]"
              aria-hidden="true"
            />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-cyan/10 blur-[80px]" aria-hidden="true" />
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

            <div className="relative">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[9px] font-bold tracking-[0.16em] text-violet-300 uppercase">Estimated annual impact</p>
                  <motion.p
                    key={annualValue}
                    initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="mt-2 font-display text-[36px] leading-none font-extrabold tracking-[-0.05em] text-white sm:text-[46px]"
                    aria-live="polite"
                  >
                    {currency.format(annualValue)}
                  </motion.p>
                  <p className="mt-2 max-w-sm text-[11px] leading-5 text-slate-400">
                    of capacity returned to {teamSize === 1 ? "one person" : `${teamSize} people`} each year.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1.5 text-[9.5px] font-semibold text-emerald-300">
                  <TrendingUp className="h-3 w-3" aria-hidden="true" /> {roiMultiple.toFixed(1)}× value
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {[
                  { icon: Clock3, label: "Hours reclaimed", value: `${number.format(annualHours)} hrs`, accent: "text-cyan-300" },
                  { icon: Users, label: "Net annual value", value: currency.format(netValue), accent: "text-violet-300" },
                  { icon: Sparkles, label: "Break-even", value: `${paybackDays} days`, accent: "text-emerald-300" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-white/8 bg-white/[0.035] p-3">
                    <stat.icon className={cn("h-3.5 w-3.5", stat.accent)} aria-hidden="true" />
                    <p className="mt-2 font-display text-[15px] font-bold text-white sm:text-base">{stat.value}</p>
                    <p className="mt-0.5 text-[8.5px] text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-white/8 bg-white/[0.025] p-4">
                <div className="flex items-center justify-between gap-3 text-[9.5px] text-slate-400">
                  <span>Value of time returned</span>
                  <span className="font-semibold text-white">{currency.format(annualValue)}</span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/8">
                  <motion.div
                    className="h-full rounded-full bg-[linear-gradient(90deg,#8b5cf6,#22d3ee)]"
                    animate={{ width: `${Math.max(6, (annualValue / maxBar) * 100)}%` }}
                    transition={{ duration: reducedMotion ? 0 : 0.35 }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-3 text-[9.5px] text-slate-400">
                  <span>Professional plan cost</span>
                  <span className="font-semibold text-white">{currency.format(annualCost)}</span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/8">
                  <motion.div
                    className="h-full rounded-full bg-white/35"
                    animate={{ width: `${Math.max(4, (annualCost / maxBar) * 100)}%` }}
                    transition={{ duration: reducedMotion ? 0 : 0.35 }}
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <Button to="/pricing" icon={ArrowRight} className="w-full sm:w-auto">
                  See the plans
                </Button>
                <p className="text-[9.5px] leading-5 text-slate-400">
                  Illustrative model. Actual results depend on your team and workflow.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
