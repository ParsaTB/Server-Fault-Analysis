
import type { ProbabilityResult } from "@/types/probability";
import { formatPercentage } from "@/lib/utils";
import { Bell, BellOff, Server, ServerCrash, ServerCog } from "lucide-react";

interface ProbabilityTreeProps {
  results: ProbabilityResult;
}

interface OutcomeProps {
  title: string;
  conditionalProbability: number;
  jointProbability: number;
  isAlert: boolean;
  accent: "violet" | "slate";
}

function Outcome({
  title,
  conditionalProbability,
  jointProbability,
  isAlert,
  accent,
}: OutcomeProps) {
  const Icon = isAlert ? Bell : BellOff;

  const accentClasses =
    accent === "violet"
      ? "border-violet-400/20 bg-violet-400/5"
      : "border-slate-400/20 bg-slate-400/5";

  const iconClasses =
    accent === "violet"
      ? "bg-violet-400/10 text-violet-300"
      : "bg-slate-400/10 text-slate-300";

  return (
    <div className={`rounded-xl border p-4 ${accentClasses}`}>
      <div className="flex items-center gap-2">
        <span
          className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${iconClasses}`}
        >
          <Icon size={16} />
        </span>

        <span className="text-sm font-medium text-foreground">
          {title}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <p className="text-xs text-muted">Conditional</p>
          <p className="mt-1 font-mono text-lg font-semibold text-foreground">
            {formatPercentage(conditionalProbability)}
          </p>
        </div>

        <div>
          <p className="text-xs text-muted">Joint probability</p>
          <p className="mt-1 font-mono text-lg font-semibold text-foreground">
            {formatPercentage(jointProbability)}
          </p>
        </div>
      </div>
    </div>
  );
}

interface StateBranchProps {
  title: string;
  probability: number;
  description: string;
  isFault: boolean;
  firstOutcome: {
    conditional: number;
    joint: number;
  };
  secondOutcome: {
    conditional: number;
    joint: number;
  };
}

function StateBranch({
  title,
  probability,
  description,
  isFault,
  firstOutcome,
  secondOutcome,
}: StateBranchProps) {
  const Icon = isFault ? ServerCrash : ServerCog;
  const accent = isFault ? "violet" : "slate";

  return (
    <div className="relative min-w-0 pt-5">
      <div
        className={`absolute left-1/2 top-0 h-5 -translate-x-1/2 border-l border-border`}
      />

      <div
        className={`rounded-xl border p-4 ${
          isFault
            ? "border-violet-400/30 bg-violet-400/5"
            : "border-border bg-surface-secondary"
        }`}
      >
        <div className="flex items-center gap-3">
          <span
            className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
              isFault
                ? "bg-violet-400/10 text-violet-300"
                : "bg-slate-400/10 text-slate-300"
            }`}
          >
            <Icon size={19} />
          </span>

          <div className="min-w-0">
            <p className="font-semibold text-foreground">{title}</p>
            <p className="mt-0.5 text-xs text-muted">{description}</p>
          </div>

          <span
            className={`ml-auto shrink-0 font-mono text-lg font-semibold ${
              isFault ? "text-violet-300" : "text-foreground"
            }`}
          >
            {formatPercentage(probability)}
          </span>
        </div>

        <div className="mt-4 border-t border-border pt-3">
          <p className="mb-3 text-xs font-medium text-muted">
            Monitoring result
          </p>

          <div className="grid gap-3">
            <Outcome
              title="Alert"
              conditionalProbability={firstOutcome.conditional}
              jointProbability={firstOutcome.joint}
              isAlert
              accent={accent}
            />

            <Outcome
              title="No alert"
              conditionalProbability={secondOutcome.conditional}
              jointProbability={secondOutcome.joint}
              isAlert={false}
              accent={accent}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProbabilityTree({ results }: ProbabilityTreeProps) {
  return (
    <section id="probability-tree" className="scroll-mt-8 space-y-4">
      <div>
        <h2 className="section-heading">Probability Tree</h2>
        <p className="mt-1 text-sm text-muted">
          Follow the probability paths from the servers initial state
          to the monitoring systems final result.
        </p>
      </div>

      <div className="panel overflow-hidden p-4 sm:p-6">
        {/* Root */}
        <div className="mx-auto max-w-xs">
          <div className="rounded-xl border border-border bg-surface-secondary p-4 text-center">
            <div className="mx-auto flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Server size={20} />
            </div>

            <p className="mt-3 font-semibold text-foreground">
              Server status
            </p>
            <p className="mt-1 text-xs text-muted">
              Initial probability distribution
            </p>
            <p className="mt-2 font-mono text-sm text-foreground">
              P(F) + P(F̄) = 100%
            </p>
          </div>

          <div className="mx-auto h-6 w-px bg-border" />
          <div className="h-px w-full bg-border" />
        </div>

        {/* Main branches */}
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          <StateBranch
            title="Faulty server"
            description="Server is defective"
            probability={results.faultProbability}
            isFault
            firstOutcome={{
              conditional: results.detectionRate,
              joint: results.faultAndAlert,
            }}
            secondOutcome={{
              conditional: results.missRate,
              joint: results.faultAndNoAlert,
            }}
          />

          <StateBranch
            title="Healthy server"
            description="Server is operating normally"
            probability={results.healthyProbability}
            isFault={false}
            firstOutcome={{
              conditional: results.falsePositiveRate,
              joint: results.healthyAndAlert,
            }}
            secondOutcome={{
              conditional: results.trueNegativeRate,
              joint: results.healthyAndNoAlert,
            }}
          />
        </div>

        {/* Legend */}
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-4 text-xs text-muted">
          <span>
            <span className="font-semibold text-foreground">
              Conditional:
            </span>{" "}
            Probability of the outcome given the server state.
          </span>
          <span>
            <span className="font-semibold text-foreground">
              Joint:
            </span>{" "}
            Probability of both events occurring together.
          </span>
        </div>
      </div>

    </section>
  );
}
