"use client";

import Image from "next/image";
import { Eye } from "lucide-react";
import { useReceipt } from "./receipt-machine";
import PortfolioTools from "./portfolio-tools";
import { useAppDispatch, useAppSelector } from "@/hooks/hooks";
import { getContactData } from "@/store/features/contactSlice";
import SlotCounter, { type SlotCounterRef } from "react-slot-counter";

import {
  getActiveCharacter,
  getActiveIndex,
  switchCharacter,
} from "@/store/features/heroSlice";
import { useEffect, useMemo, useRef, useState } from "react";
import { BLUR_FADE_DELAY } from "@/lib/utils";
import BlurFade from "@/components/magicui/blur-fade";
import { TypeAnimation } from "react-type-animation";
import { motion, AnimatePresence } from "framer-motion";
import { FloatingHireMe } from "./hire-me";
import Verified from "./verified";
import ImagePreviewModal from "./image-preview-modal";
import OfflineStatusTooltip from "./offline-status-toolpit";
import SwitchProfile from "./switch-profile";
import {
  getVisitorCounts,
  setVisitorCounts,
  Visitors,
} from "@/store/features/visitorSlice";
import { useFetch } from "@/hooks/use-fetch";
import { ViewCountSkeleton } from "../skeleton";

export default function Profile() {
  const { active } = useReceipt();
  const dispatch = useAppDispatch();
  const activeIndex = useAppSelector(getActiveIndex);
  const user = useAppSelector(getActiveCharacter);
  const contact = useAppSelector(getContactData);
  const counts = useAppSelector(getVisitorCounts);
  const pageviews = Number.isFinite(counts?.pageviews) ? counts.pageviews : 0;
  const [previewOpen, setPreviewOpen] = useState(false);
  const { data: visitorData, loading: viewsLoading } = useFetch<Visitors>("/send", {
    revalidate: 120,
    tags: ["visitor"],
  });
  const titles = user?.titles;
  const typingSequence = useMemo(() => {
    if (!Array.isArray(titles)) return [];

    return titles
      .filter((t): t is string => typeof t === "string" && t.trim().length > 0)
      .flatMap((t) => [t, 2000]);
  }, [titles]);

  const [isTypingPaused, setIsTypingPaused] = useState(false);

  // ✅ Proper ref typing for SlotCounter
  const counterRef = useRef<SlotCounterRef | null>(null);

  useEffect(() => {
    counterRef.current?.startAnimation();
  }, [pageviews]);
  useEffect(() => {
    if (visitorData) {
      if (
        Number.isFinite(visitorData.visitors) &&
        Number.isFinite(visitorData.pageviews)
      ) {
        dispatch(setVisitorCounts(visitorData));
      } else {
        console.error(
          "Invalid visitor count response: expected numeric visitors and pageviews.",
        );
      }
    }
  }, [visitorData, dispatch]);

  if (!user) return null;

  return (
    <div className="relative flex flex-col gap-2 sm:flex-row sm:items-stretch sm:justify-between sm:gap-3">
      {/* Left */}
      <div className="flex min-w-0 flex-1 items-center gap-3">
        {/* Profile Image */}
        <div className="shrink-0">
          <div
            onClick={() => setPreviewOpen(true)}
            className="relative rounded-[12px] border border-border p-1 cursor-pointer transition duration-300 hover:brightness-90"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={user.avatar?.url || activeIndex}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.18 }}
              >
                <Image
                  src={user.avatar?.url || "/avatar.png"}
                  alt={`${user.name} profile photo`}
                  width={110}
                  height={110}
                  draggable={false}
                  className="size-[clamp(5rem,25vw,6.25rem)] md:size-29 select-none rounded-[8px] object-cover object-top"
                  priority
                />
              </motion.div>
            </AnimatePresence>
            <OfflineStatusTooltip />
          </div>
        </div>

        {/* Name + Title */}
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 pt-2 select-none sm:self-stretch sm:justify-between sm:gap-0 sm:py-1">
          <SwitchProfile
            activeIndex={activeIndex}
            onClick={() => dispatch(switchCharacter())}
          />

          <div className="sm:-mb-3">
            <div>
              <h1 className="relative block text-[clamp(1rem,5.5vw,1.25rem)] sm:text-[1.55rem] font-bold leading-[1.08] text-foreground">
                <BlurFade delay={BLUR_FADE_DELAY}>
                  <span className="flex items-center gap-0.5">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={`${activeIndex}-${user.name}`}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        className="inline-flex min-w-0 items-center gap-0.5 sm:whitespace-nowrap"
                      >
                        {user.name}
                        {user.isVerified && (
                          <Verified className="shrink-0 text-blue-500" />
                        )}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </BlurFade>
              </h1>
            </div>

            <div
              className="relative mt-1 grid min-h-5 text-sm leading-5 [overflow-wrap:anywhere] sm:mt-0 sm:block sm:text-base sm:leading-normal"
              onMouseEnter={() => setIsTypingPaused(true)}
              onMouseLeave={() => setIsTypingPaused(false)}
            >
              {/* Reserve the tallest title so the name stays still while typing. */}
              {titles?.map(title => (
                <span key={title} aria-hidden="true" className="invisible col-start-1 row-start-1 font-medium sm:hidden">
                  {title}|
                </span>
              ))}
              <BlurFade className="col-start-1 row-start-1 min-w-0" delay={BLUR_FADE_DELAY * 1.2}>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`title-${activeIndex}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="block sm:inline-block"
                  >
                    {typingSequence.length > 0 ? (
                      isTypingPaused ? (
                        <span className="text-sm text-muted-foreground font-medium">
                          {user.titles?.[0] || "—"}
                        </span>
                      ) : (
                        <TypeAnimation
                          sequence={typingSequence}
                          speed={50}
                          repeat={Infinity}
                          className="text-sm text-muted-foreground font-medium"
                        />
                      )
                    ) : (
                      <span className="text-sm text-muted-foreground font-medium">
                        —
                      </span>
                    )}
                  </motion.span>
                </AnimatePresence>
              </BlurFade>
            </div>
          </div>
        </div>
      </div>

      {/* Right */}
      <div hidden={active} className="order-first flex flex-row-reverse items-center justify-between sm:order-last sm:flex-col sm:items-end">
        <PortfolioTools />

        <div
          title="Visitor Count"
          className="flex h-9 sm:mt-auto sm:h-auto items-center justify-center gap-1.5 font-medium text-muted-foreground transition-all duration-300 hover:text-foreground select-none"
        >
          <Eye className="size-4 sm:mt-1" />

          {viewsLoading && !pageviews ? (
            <ViewCountSkeleton />
          ) : (
            <SlotCounter
              ref={counterRef}
              value={pageviews}
              duration={0.8}
              charClassName="text-xs sm:text-sm"
            />
          )}
        </div>
      </div>

      {!active && <FloatingHireMe email={contact.email} />}

      <ImagePreviewModal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        src={user.avatar?.url || "/avatar.png"}
        alt={`${user.name} profile`}
      />
    </div>
  );
}
