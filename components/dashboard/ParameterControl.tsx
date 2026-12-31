"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  Gauge,
  ShieldAlert,
  SlidersHorizontal,
  Target,
} from "lucide-react";

import type { ProbabilityInputs } from "@/types/probability";

interface ParameterControlsProps {
  values: ProbabilityInputs;
  onChange: (values: ProbabilityInputs) => void;
}

interface ParameterConfig {
  key: keyof ProbabilityInputs;
  title: string;
  description: string;
  icon: typeof Activity;
  color: "danger" | "primary" | "warning";
}

const parameters: ParameterConfig[] = [
  {
    key: "faultProbability",
    title: "Fault Probability",
    description: "Prior probability that a server is faulty.",
    icon: ShieldAlert,
    color: "danger",
  },
  {
    key: "detectionRate",
    title: "Detection Rate",
    description: "Probability of detecting a faulty server.",
    icon: Target,
    color: "primary",
  },
  {
    key: "falsePositiveRate",
    title: "False Positive Rate",
    description: "Probability of an alert when the server is healthy.",
    icon: Gauge,
    color: "warning",
  },
];

const colorStyles = {
  danger: {
    icon: "bg-danger/10 text-danger",
    value: "text-danger",
    range: "accent-rose-400",
  },
  primary: {
    icon: "bg-primary/10 text-primary",
    value: "text-primary",
    range: "accent-indigo-400",
  },
  warning: {
    icon: "bg-warning/10 text-warning",
    value: "text-warning",
    range: "accent-amber-400",
  },
};

interface ParameterCardProps {
  config: ParameterConfig;
  value: number;
  onChange: (value: number) => void;
}

function ParameterCard({
  config,
  value,
  onChange,
}: ParameterCardProps) {
  const [draft, setDraft] = useState(String(value * 100));
  const [isFocused, setIsFocused] = useState(false);

  const styles = colorStyles[config.color];
  const Icon = config.icon;
  const percentage = value * 100;

  // Sync external changes (such as slider updates) with the number input.
  useEffect(() => {
    if (!isFocused) {
      setDraft(String(Number(percentage.toFixed(2))));
    }
  }, [percentage, isFocused]);

  function handleNumberChange(rawValue: string) {
    setDraft(rawValue);

    if (rawValue.trim() === "") return;

    const parsedValue = Number(rawValue);

    if (
      Number.isFinite(parsedValue) &&
      parsedValue >= 0 &&
      parsedValue <= 100
    ) {
      onChange(parsedValue / 100);
    }
  }

  function handleBlur() {
    setIsFocused(false);

    const parsedValue = Number(draft);

    if (
      draft.trim() === "" ||
      !Number.isFinite(parsedValue) ||
      parsedValue < 0 ||
      parsedValue > 100
    ) {
      setDraft(String(Number(percentage.toFixed(2))));
      return;
    }

    const normalizedValue = parsedValue / 100;

    onChange(normalizedValue);
    setDraft(String(parsedValue));
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border/80 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <div
            className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${styles.icon}`}
          >
            <Icon size={20} strokeWidth={1.8} />
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-foreground">
              {config.title}
            </h3>

            <p className="mt-1 text-xs leading-5 text-muted">
              {config.description}
            </p>
          </div>
        </div>

        <span
          className={`shrink-0 font-mono text-lg font-semibold ${styles.value}`}
        >
          {percentage.toFixed(2)}%
        </span>
      </div>

      <div className="mt-7">
        <div className="flex items-center justify-between gap-3">
          <label
            htmlFor={`${config.key}-slider`}
            className="text-xs font-medium text-muted"
          >
            Adjust probability
          </label>

          <div className="flex items-center gap-2">
            <input
              id={`${config.key}-number`}
              type="number"
              min="0"
              max="100"
              step="0.1"
              inputMode="decimal"
              value={draft}
              onFocus={() => setIsFocused(true)}
              onChange={(event) =>
                handleNumberChange(event.target.value)
              }
              onBlur={handleBlur}
              aria-label={`${config.title} percentage`}
              className="h-9 w-20 rounded-lg border border-border bg-background px-2 text-right font-mono text-sm text-foreground outline-none transition-colors focus:border-primary"
            />

            <span className="text-sm text-muted">%</span>
          </div>
        </div>

        <input
          id={`${config.key}-slider`}
          type="range"
          min="0"
          max="100"
          step="0.1"
          value={percentage}
          onChange={(event) =>
            onChange(Number(event.target.value) / 100)
          }
          aria-label={`${config.title} slider`}
          className={`mt-5 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-surface-secondary ${styles.range}`}
        />

        <div className="mt-2 flex justify-between text-[11px] text-muted-foreground">
          <span>0%</span>
          <span>50%</span>
          <span>100%</span>
        </div>
      </div>
    </div>
  );
}

export function ParameterControls({
  values,
  onChange,
}: ParameterControlsProps) {
  function updateParameter(
    key: keyof ProbabilityInputs,
    value: number
  ) {
    onChange({
      ...values,
      [key]: value,
    });
  }

  return (
    <section id="parameters" className="space-y-5 scroll-mt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={18} className="text-primary" />
            <h2 className="section-heading">
              Probability Parameters
            </h2>
          </div>

          <p className="mt-2 text-sm text-muted">
            Adjust the input probabilities to explore different scenarios.
          </p>
        </div>

        <span className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-muted">
          Range: 0–100%
        </span>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        {parameters.map((config) => (
          <ParameterCard
            key={config.key}
            config={config}
            value={values[config.key]}
            onChange={(value) =>
              updateParameter(config.key, value)
            }
          />
        ))}
      </div>
    </section>
  );
}