
"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { ProbabilityResult } from "@/types/probability";

interface ProbabilityChartsProps {
  results: ProbabilityResult;
}

const OUTCOME_COLORS = [
  "#8b5cf6",
  "#64748b",
  "#f59e0b",
  "#10b981",
];

const tooltipStyle = {
  backgroundColor: "#151a27",
  border: "1px solid #30384a",
  borderRadius: "12px",
  color: "#f1f3f9",
  fontSize: "12px",
  padding: "10px 14px",
};

export function ProbabilityCharts({
  results,
}: ProbabilityChartsProps) {
  const outcomeData = [
    {
      name: "Fault + Alert",
      value: results.faultAndAlert * 100,
    },
    {
      name: "Healthy + Alert",
      value: results.healthyAndAlert * 100,
    },
    {
      name: "Fault + No Alert",
      value: results.faultAndNoAlert * 100,
    },
    {
      name: "Healthy + No Alert",
      value: results.healthyAndNoAlert * 100,
    },
  ];

  const conditionalData = [
    {
      name: "Alert",
      fault: (results.faultGivenAlert ?? 0) * 100,
      healthy: (results.healthyGivenAlert ?? 0) * 100,
    },
    {
      name: "No Alert",
      fault: (results.faultGivenNoAlert ?? 0) * 100,
      healthy: (results.healthyGivenNoAlert ?? 0) * 100,
    },
  ];

  return (
    <section id="analysis" className="space-y-4 scroll-mt-8">
      <div>
        <h2 className="section-heading">
          Probability Visualization
        </h2>

        <p className="mt-1 text-sm text-muted">
          Visual breakdown of system outcomes and conditional probabilities.
        </p>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {/* Outcome Distribution */}
        <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Outcome Distribution
            </h3>

            <p className="mt-1 text-xs text-muted">
              Joint probability of each possible outcome.
            </p>
          </div>

          <div className="relative mt-5 h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={outcomeData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={68}
                  outerRadius={94}
                  paddingAngle={3}
                  stroke="none"
                  animationDuration={700}
                >
                  {outcomeData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={OUTCOME_COLORS[index]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value) =>
                    `${Number(value).toFixed(2)}%`
                  }
                  contentStyle={tooltipStyle}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xs text-muted">
                Total probability
              </span>

              <span className="mt-1 font-mono text-2xl font-semibold text-foreground">
                100%
              </span>
            </div>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-3">
            {outcomeData.map((item, index) => (
              <div
                key={item.name}
                className="flex min-w-0 items-start gap-2"
              >
                <span
                  className="mt-1 size-2 shrink-0 rounded-full"
                  style={{
                    backgroundColor: OUTCOME_COLORS[index],
                  }}
                />

                <div className="min-w-0">
                  <p className="truncate text-xs text-muted">
                    {item.name}
                  </p>

                  <p className="mt-1 font-mono text-sm font-semibold text-foreground">
                    {item.value.toFixed(2)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Conditional Probability Comparison */}
        <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Conditional Fault Probability
            </h3>

            <p className="mt-1 text-xs text-muted">
              Probability of a faulty server based on the alert status.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-violet-400" />
              <span className="text-xs text-muted">Faulty</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-400" />
              <span className="text-xs text-muted">Healthy</span>
            </div>
          </div>

          <div className="mt-4 h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={conditionalData}
                margin={{
                  top: 10,
                  right: 5,
                  left: -22,
                  bottom: 5,
                }}
                barCategoryGap="35%"
              >
                <CartesianGrid
                  stroke="#283041"
                  strokeDasharray="3 5"
                  vertical={false}
                />

                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8992a5", fontSize: 12 }}
                  dy={10}
                />

                <YAxis
                  domain={[0, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8992a5", fontSize: 11 }}
                  tickFormatter={(value) => `${value}%`}
                />

                <Tooltip
                  formatter={(value) =>
                    `${Number(value).toFixed(2)}%`
                  }
                  contentStyle={tooltipStyle}
                  cursor={{ fill: "#ffffff", opacity: 0.03 }}
                />

                <Bar
                  dataKey="fault"
                  name="Faulty"
                  stackId="probability"
                  fill="#8b5cf6"
                  maxBarSize={64}
                />

                <Bar
                  dataKey="healthy"
                  name="Healthy"
                  stackId="probability"
                  fill="#10b981"
                  radius={[7, 7, 0, 0]}
                  maxBarSize={64}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <p className="mt-2 text-xs leading-5 text-muted">
            Each column represents 100% of servers in that alert category.
          </p>
        </div>
      </div>
    </section>
  );
}
