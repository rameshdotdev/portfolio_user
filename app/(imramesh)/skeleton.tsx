"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Eye } from "lucide-react";
import { useReceipt } from "./components/receipt-machine";
import { useMediaQuery } from "@/hooks/use-media-query";
import HorizontalDashedBorder from "@/components/horizontal-dashed-border";
import VerticalDashedBorder from "@/components/virtical-dashed-border";
import BlurFade from "@/components/magicui/blur-fade";
import { BLUR_FADE_DELAY } from "@/lib/utils";

export function ViewCountSkeleton() {
  return <Skeleton aria-hidden="true" className="h-3.5 w-8 rounded-sm motion-reduce:animate-none" />;
}

export function ProfileSkeleton() {
  const { active } = useReceipt();

  return (
    <div
      role="status"
      aria-label="Loading profile"
      className="relative"
    >
      <div aria-hidden="true" className="grid grid-cols-[auto_minmax(0,1fr)_auto] grid-rows-[2rem_1fr_auto] items-center gap-x-1 sm:flex sm:items-stretch sm:justify-between sm:gap-3 motion-reduce:**:animate-none">
        <div className="contents sm:flex sm:min-w-0 sm:flex-1 sm:items-center sm:gap-3">
          <div className="relative row-span-3 mr-2 shrink-0 rounded-xl sm:mr-0 border border-border p-1">
            <Skeleton className="w-[clamp(4rem,20vw,6.25rem)] h-[clamp(5rem,23.5vw,7.25rem)] sm:size-25 rounded-lg md:size-29" />
            <div className="absolute -right-2 -bottom-2 flex size-6 items-center justify-center rounded-full border-2 border-border bg-background shadow-lg">
              <Skeleton className="size-2 rounded-full" />
            </div>
          </div>

          <div className="max-sm:contents flex min-w-0 flex-1 flex-col justify-between self-stretch sm:gap-0 sm:py-1">
            <Skeleton className="col-start-2 row-start-1 size-4 rounded-full md:mt-2" />
            <div className="max-sm:contents sm:space-y-2 sm:-mb-1">
              <div className="col-start-2 col-span-2 row-start-2 flex items-center gap-1.5">
                <Skeleton className="h-6 w-32 sm:w-40" />
                <Skeleton className="size-5 shrink-0 rounded-full" />
              </div>
              <Skeleton className="col-start-2 row-start-3 h-3.5 w-28 max-w-full max-sm:mb-1.5" />
            </div>
          </div>
        </div>

        {!active && (
          <div className="max-sm:contents sm:flex sm:flex-col sm:items-end sm:justify-between">
            <div className="col-start-2 col-span-2 row-start-1 flex justify-self-end gap-4 sm:-mr-2 sm:gap-0">
              {["search", "sound", "theme", "receipt"].map(tool => (
                <div key={tool} className={tool === "receipt" ? "hidden size-[30px] place-items-center sm:grid" : "grid size-4 sm:size-[30px] place-items-center"}>
                  <Skeleton className="size-4 sm:size-5 rounded-md" />
                </div>
              ))}
            </div>
            <div className="col-start-3 row-start-3 max-sm:mb-1.5 flex h-5 items-center gap-1.5">
              <Eye className="size-4 sm:size-3.5 text-muted-foreground" />
              <ViewCountSkeleton />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function AboutSkeleton() {
  const isSmallMobile = useMediaQuery("(max-width: 372px)");
  return (
    <div className="mb-4">
      <div className="flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
        <div>
          <Skeleton className="h-4 w-full rounded-md mb-1" />
          <Skeleton className="h-4 w-full rounded-md mb-1" />
          <br />
          <Skeleton className="h-4 w-full rounded-md mb-1" />
          <Skeleton className="h-4 w-5/6 rounded-md" />
        </div>
      </div>
      <div>
        <div
          className={`flex ${isSmallMobile ? "flex-col" : ""} pt-4.5 gap-2 select-none`}
        >
          <Skeleton className="h-9 rounded w-full sm:w-40" />
          <Skeleton className="h-9 rounded w-full sm:w-40" />
        </div>
      </div>
    </div>
  );
}

function ProjectCardSkeleton({ idx }: { idx: number }) {
  const showMobileSeparator = idx !== 3 && idx % 2 === 0;

  return (
    <div>
      <div className="relative z-10 p-3">
        <BlurFade delay={BLUR_FADE_DELAY * (idx + 1)}>
          <div className="group flex w-full flex-col gap-2">
            {/* Card */}
            <div className="rounded-[12px] border border-border p-[4px]">
              <div className="relative h-[200px] w-full overflow-hidden rounded-[8px] border border-border bg-muted/40 select-none sm:h-[170px] md:h-[200px]">
                {/* Subtitle skeleton */}
                <div className="absolute left-2 top-2 h-4 w-24 rounded bg-muted animate-pulse" />

                {/* Preview container */}
                <div className="absolute bottom-0 left-1/2 h-[75%] w-[80%] -translate-x-1/2 rounded-t-[6px] bg-background p-[2px] pb-0">
                  <div className="h-full w-full overflow-hidden rounded-t-[4px] bg-muted animate-pulse" />
                </div>

                {/* Pin skeleton */}
                <div className="absolute right-2 top-2 h-6 w-6 rounded-full bg-muted animate-pulse" />
              </div>
            </div>

            {/* Text Content */}
            <div className="flex flex-col gap-2 px-2">
              <div className="flex items-center justify-between">
                <div className="h-5 w-32 rounded bg-muted animate-pulse" />
                <div className="h-3 w-3 rounded-full bg-muted animate-pulse" />
              </div>

              <div className="space-y-2">
                <div className="h-4 w-full rounded bg-muted animate-pulse" />
                <div className="h-4 w-3/4 rounded bg-muted animate-pulse" />
              </div>

              <div className="flex items-center gap-2">
                <div className="h-4 w-20 rounded bg-muted animate-pulse" />
                <div className="h-4 w-4 rounded bg-muted animate-pulse" />
              </div>
            </div>
          </div>
        </BlurFade>
      </div>

      {/* dashed separator (mobile only) */}
      {showMobileSeparator && (
        <div className="block md:hidden">
          <HorizontalDashedBorder />
        </div>
      )}
    </div>
  );
}

export function ProjectsGridListSkeleton() {
  return (
    <div className="relative grid grid-cols-1 gap-0 sm:grid-cols-2">
      {/* Middle dashed horizontal line (desktop) */}
      <div className="absolute left-0 top-1/2 z-0 hidden w-full -translate-y-1/2 md:block">
        <HorizontalDashedBorder />
      </div>

      {/* Middle dashed vertical line (desktop) */}
      <div className="absolute inset-y-0 hidden sm:left-1/2 -translate-x-1/2 sm:block">
        <VerticalDashedBorder />
      </div>

      {Array.from({ length: 4 }).map((_, idx) => (
        <ProjectCardSkeleton key={idx} idx={idx} />
      ))}
    </div>
  );
}
