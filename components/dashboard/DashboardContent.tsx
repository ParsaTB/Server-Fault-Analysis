
"use client";

import { useMemo, useState } from "react";


import { calculateProbabilities } from "@/lib/probability";

import type { ProbabilityInputs } from "@/types/probability";
import { DashboardShell } from "../layout/DashboardShell";
import { ParameterControls } from "./ParameterControl";
import { MetricCards } from "./MetricCard";
import { ProbabilityCharts } from "./ProbabilityCharts";
import { ProbabilityTree } from "./ProbabilityTree";

const DEFAULT_INPUTS: ProbabilityInputs = {
  faultProbability: 0.05,
  detectionRate: 0.9,
  falsePositiveRate: 0.1,
};

export function DashboardContent() {
  const [inputs, setInputs] =
    useState<ProbabilityInputs>(DEFAULT_INPUTS);

  const results = useMemo(
    () => calculateProbabilities(inputs),
    [inputs]
  );

  return (
    <DashboardShell>
      <div className="space-y-9">
        {/* Overview */}
        <section id="overview">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5">
            <span className="size-1.5 rounded-full bg-primary" />

            <span className="text-xs font-medium text-primary">
              Probability Analysis System
            </span>
          </div>

          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Server Reliability Overview
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Explore how probability theory and Bayes theorem
            determine the likelihood of server failure based on
            monitoring system alerts.
          </p>
        </section>

        {/* Parameters */}
        <ParameterControls
          values={inputs}
          onChange={setInputs}
        />

        {/* Main Results */}
        <MetricCards results={results} />

        {/* Charts */}
        <ProbabilityCharts results={results} />

        {/* Tree */}
        <ProbabilityTree results={results} />
      </div>
    </DashboardShell>
  );
}
