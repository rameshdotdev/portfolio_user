"use client";
import { MotionConfig } from "framer-motion";
import { ScrollProgress } from "@/components/scroll-progress";
import React from "react";
import BgDotGrid from "@/components/bg-dot-grid";
import HorizontalDashedBorder from "@/components/horizontal-dashed-border";
import VerticalDashedBorderLayout from "@/components/vertical-dashed-border-layout";
import { SoundProvider } from "@/providers/sound-provider";
import ReceiptMachine from "./components/receipt-machine";
import { TooltipProvider } from "@/components/ui/tooltip";
import VisitorTracker from "../visitors-tracker";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <TooltipProvider delayDuration={120}>
        <SoundProvider>
          <VisitorTracker />
          <ReceiptMachine>
            <VerticalDashedBorderLayout>
              <BgDotGrid />
            </VerticalDashedBorderLayout>
            <HorizontalDashedBorder />
            {children}

            <HorizontalDashedBorder />
            <VerticalDashedBorderLayout>
              <BgDotGrid />
            </VerticalDashedBorderLayout>
          </ReceiptMachine>
        </SoundProvider>

      </TooltipProvider>
    </MotionConfig>
  );
}
