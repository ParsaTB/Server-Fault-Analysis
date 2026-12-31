import {
  Activity,
  Bell,
  BellOff,
  ShieldAlert,
} from "lucide-react";

import type { ProbabilityResult } from "@/types/probability";
import { formatPercentage } from "@/lib/utils";

interface MetricCardsProps {
  results: ProbabilityResult;
}

export function MetricCards({ results }: MetricCardsProps) {
  const metrics = [
    {
      id: "alert",
      title: "Alert Probability",
      formula: "P(A)",
      value: results.alertProbability,
      icon: Bell,
      description: "Chance of receiving an alert.",
      style: "default",
    },
    {
      id: "no-alert",
      title: "No Alert Probability",
      formula: "P(Ā)",
      value: results.noAlertProbability,
      icon: BellOff,
      description: "Chance of receiving no alert.",
      style: "default",
    },
    {
      id: "fault-given-alert",
      title: "Fault Given Alert",
      formula: "P(F | A)",
      value: results.faultGivenAlert,
      icon: ShieldAlert,
      description: "Probability of a fault when an alert is triggered.",
      style: "highlight",
    },
    {
      id: "fault-given-no-alert",
      title: "Fault Given No Alert",
      formula: "P(F | Ā)",
      value: results.faultGivenNoAlert,
      icon: Activity,
      description: "Probability of a fault despite no alert.",
      style: "default",
    },
  ] as const;

  return (
    <section id="metrics" className="space-y-4 scroll-mt-8">
      <div>
        <h2 className="section-heading">
          Key Probability Results
        </h2>

        <p className="mt-1 text-sm text-muted">
          The four probabilities that describe the systems outcomes.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          const highlighted = metric.style === "highlight";

          return (
            <article
              key={metric.id}
              className={
                highlighted
                  ? "rounded-2xl border border-violet-400/40 bg-[#211b35] p-5 shadow-[0_8px_30px_rgba(139,92,246,0.08)]"
                  : "rounded-2xl border border-border bg-surface p-5"
              }
            >
              <div className="flex items-center justify-between gap-3">
                <div
                  className={
                    highlighted
                      ? "flex size-9 items-center justify-center rounded-xl bg-violet-400/15 text-violet-300"
                      : "flex size-9 items-center justify-center rounded-xl bg-surface-secondary text-muted"
                  }
                >
                  <Icon size={18} />
                </div>

                <span
                  className={
                    highlighted
                      ? "font-mono text-xs text-violet-300"
                      : "font-mono text-xs text-muted-foreground"
                  }
                >
                  {metric.formula}
                </span>
              </div>

              <p
                className={
                  highlighted
                    ? "mt-5 text-sm font-semibold text-violet-100"
                    : "mt-5 text-sm font-medium text-foreground"
                }
              >
                {metric.title}
              </p>

              <p
                className={
                  highlighted
                    ? "mt-2 font-mono text-3xl font-semibold tracking-tight text-violet-300"
                    : "mt-2 font-mono text-3xl font-semibold tracking-tight text-foreground"
                }
              >
                {formatPercentage(metric.value)}
              </p>

              <p
                className={
                  highlighted
                    ? "mt-3 text-xs leading-5 text-violet-200/70"
                    : "mt-3 text-xs leading-5 text-muted"
                }
              >
                {metric.description}
              </p>

              {highlighted && (
                <div className="mt-4 flex items-center gap-2 border-t border-violet-300/15 pt-3">
                  <span className="size-1.5 rounded-full bg-violet-300" />
                  <span className="text-[11px] font-medium text-violet-200">
                    Primary result · Bayes theorem
                  </span>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}