"use client";

import { useEffect, useRef, useState } from "react";
import SearchPanel from "./search-panel";
import { Search, Volume2, VolumeX } from "lucide-react";
import { LiaReceiptSolid } from "react-icons/lia";
import { ThemeToggle } from "@/components/theme-toggle";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useSoundSettings } from "@/providers/sound-provider";
import { useReceipt } from "./receipt-machine";

const button = "grid size-11 sm:size-[30px] shrink-0 cursor-pointer place-items-center rounded-md border border-transparent text-muted-foreground transition-colors hover:border-border hover:bg-muted/60 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-[19px]";

export function SoundButton({ className = "" }: { className?: string }) {
  const { enabled, setEnabled } = useSoundSettings();
  const label = enabled ? "Mute sounds" : "Enable sounds";
  return (
    <button type="button" data-ignore-button="true" className={button + " " + className}
      title={label} aria-label={label} onClick={() => setEnabled(!enabled)}>
      {enabled ? <Volume2 /> : <VolumeX />}
    </button>
  );
}

export default function PortfolioTools({ inline = false }: { inline?: boolean }) {
  const { active, start } = useReceipt();
  const [isOpen, setOpen] = useState(false);
  const theme = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const open = () => {
    opener.current = document.activeElement as HTMLElement;
    setOpen(true);
  };

  useEffect(() => {
    if (active) return;
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (event.repeat) return;
        if (isOpen) setOpen(false);
        else open();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [isOpen, active]);

  return (
    <div hidden={active} className={`flex items-center sm:gap-0 ${inline ? "shrink-0" : "col-start-2 col-span-2 row-start-1 justify-self-end sm:-mr-2 gap-4 max-sm:[&_button]:relative max-sm:[&_button]:size-4 max-sm:[&_button]:border-0 max-sm:[&_button]:bg-transparent! max-sm:[&_button]:p-0 max-sm:[&_button]:after:absolute max-sm:[&_button]:after:-inset-2 max-sm:[&_svg]:size-4!"}`}>
      <button className={button} aria-label="Search portfolio" aria-keyshortcuts="Control+k Meta+k"
        title="Search (Ctrl / ⌘ K)" onClick={open}><Search /></button>
      <SoundButton />
      <div ref={theme} className={inline ? "sm:flex" : "flex"}><ThemeToggle className={button} /></div>
      <button className={button + " max-sm:hidden"} aria-label="Open receipt machine" title="Receipt machine"
        onClick={start}><LiaReceiptSolid /></button>
      <Dialog open={isOpen} onOpenChange={setOpen}>
        <DialogContent
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            opener.current?.focus({ preventScroll: true });
          }}
          showCloseButton={false}
          overlayClassName="z-[1001] bg-black/65 backdrop-blur-[3px]"
          className="z-[1002] flex h-[min(589px,calc(100dvh-2rem))] w-[calc(100%-1.5rem)] max-w-[700px] flex-col gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-[700px] dark:border-[#333] dark:bg-[#0e0d0a] dark:text-[#d6d6d6]">
          <SearchPanel close={() => setOpen(false)} toggleTheme={() => theme.current?.querySelector("button")?.click()} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
