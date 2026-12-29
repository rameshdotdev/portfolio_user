"use client";
import { useEffect, useState } from "react";
import { Gitmap, type ContributionDay } from "./ui/gitmap";
import { format, parseISO } from "date-fns";
import { contributions as snapshot } from "@/data/portfolio/contributions";

const activityUrl = "https://github-contributions-api.jogruber.de/v4/rameshdotdev?y=last";

export function GithubContributions() {
  const [contributions, setContributions] = useState(snapshot);

  useEffect(() => {
    const controller = new AbortController();

    async function refresh() {
      try {
        const response = await fetch(activityUrl, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) return;

        const { contributions: days } = await response.json();
        if (!Array.isArray(days) || !days.length) return;
        const year = days.slice(-366);
        if (!year.every((day): day is ContributionDay =>
          typeof day?.date === "string" && !isNaN(parseISO(day.date).getTime()) &&
          Number.isInteger(day.count) && day.count >= 0 &&
          Number.isInteger(day.level) && day.level >= 0 && day.level <= 4
        )) return;

        if (!controller.signal.aborted) setContributions(year);
      } catch {
        // Keep the dated snapshot when GitHub activity is unavailable.
      }
    }

    void refresh();
    return () => controller.abort();
  }, []);

  const colors = {
    empty: "var(--gitmap-ocean-empty)",
    level1: "var(--gitmap-ocean-level-1)",
    level2: "var(--gitmap-ocean-level-2)",
    level3: "var(--gitmap-ocean-level-3)",
    level4: "var(--gitmap-ocean-level-4)",
  };
  const from = parseISO(contributions[0].date);
  const to = parseISO(contributions[contributions.length - 1].date);

  return (
    <>
      <div
        data-gitmap-theme="ocean"
        className="overflow-x-auto sm:overflow-x-clip overflow-y-hidden"
      >
        <Gitmap
          contributions={contributions}
          from={from}
          to={to}
          colors={colors}
          showCounts={true}
          cellGap={3}
          // showDays={false}
          showFooter={true}
        />
      </div>

      <footer className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] sm:text-sm whitespace-nowrap">
        <div>
          {contributions.reduce((sum, d) => sum + d.count, 0)} contributions through {format(to, "MMM d, yyyy")}
        </div>

        <div className="ml-auto flex items-center gap-0.5">
          <span className="mr-1 text-muted-foreground">Less</span>

          {Object.values(colors).map((color, i) => (
            <svg key={i} width="12" height="12">
              <rect
                width="12"
                height="12"
                rx="2"
                ry="2"
                fill={color}
                className="stroke-white/5"
              />
            </svg>
          ))}

          <span className="ml-1 text-muted-foreground">More</span>
        </div>
      </footer>
    </>
  );
}
