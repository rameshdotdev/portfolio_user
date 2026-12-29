"use client";

import { useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import {
  ArrowDown, ArrowUp, ArrowUpRight, BriefcaseBusiness, Command, Copy,
  CornerDownLeft, FileText, Folder, GraduationCap, House, Mail, Moon,
  Newspaper, Search, Sun, UserRound, Volume2, VolumeX, Wrench,
} from "lucide-react";
import { LiaReceiptSolid } from "react-icons/lia";
import { Icons } from "@/components/icons";
import { DialogClose, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useAppSelector } from "@/hooks/hooks";
import { useSoundSettings } from "@/providers/sound-provider";
import { getContactData } from "@/store/features/contactSlice";
import { selectProjects } from "@/store/features/projectSlice";
import { useReceipt } from "./receipt-machine";
import styles from "./search-panel.module.css";

type Result = {
  label: string;
  icon: ReactNode;
  detail?: string;
  keywords?: string;
  external?: boolean;
  run: () => void;
};

type Props = { close: () => void; toggleTheme: () => void };

export default function SearchPanel({ close, toggleTheme }: Props) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { start } = useReceipt();
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  const { enabled, setEnabled } = useSoundSettings();
  const projects = useAppSelector(selectProjects);
  const { email, social } = useAppSelector(getContactData);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      toast.success("Email copied");
    } catch {
      toast.error("Couldn’t copy email", { description: email });
    }
  }

  const page = (label: string, href: string, icon: ReactNode): Result => ({
    label, icon, run: () => router.push(href),
  });

  const priority = ["github", "x", "linkedin"];
  const socials = Object.values(social ?? {})
    .filter(item => /^https?:\/\//i.test(item?.url))
    .sort((a, b) => {
      const rank = (key: string) => priority.includes(key) ? priority.indexOf(key) : priority.length;
      return rank(a.icon) - rank(b.icon);
    })
    .map(({ name, url, icon }) => {
      const Icon = Icons[icon as keyof typeof Icons] ?? Icons.globe;
      return {
        label: icon === "x" ? "Twitter / X" : icon === "linkedin" ? "LinkedIn" : name,
        icon: <Icon />,
        detail: url.split(/[?#]/)[0].split("/").filter(Boolean).at(-1),
        external: true,
        run: () => window.open(url, "_blank", "noopener,noreferrer"),
      };
    });

  const groups: Record<string, Result[]> = {
    Pages: [
      page("Home", "/", <House />),
      page("Projects", "/projects", <Folder />),
      page("Experiences", "/experiences", <BriefcaseBusiness />),
      page("Skills & technologies", "/#skills", <Wrench />),
      page("Resume", "/resume", <FileText />),
    ],
    Projects: projects.map(project => ({
      label: project.title,
      icon: <Folder />,
      detail: project.stack?.slice(0, 3).join(" · ") || project.subTitle,
      keywords: [project.subTitle, ...(project.stack ?? [])].join(" "),
      run: () => router.push("/projects/" + project._id),
    })),
    Actions: [
      { label: dark ? "Switch to light mode" : "Switch to dark mode",
        icon: dark ? <Sun /> : <Moon />, keywords: "toggle theme", run: toggleTheme },
      { label: enabled ? "Mute sounds" : "Unmute sounds",
        icon: enabled ? <VolumeX /> : <Volume2 />, keywords: "audio volume", run: () => setEnabled(!enabled) },
      { label: "Copy email", detail: email, icon: <Copy />, run: copyEmail },
      { label: "Send an email", icon: <Mail />, keywords: "send email contact",
        run: () => window.location.assign("mailto:" + email) },
      { label: "Open receipt machine", icon: <LiaReceiptSolid />, keywords: "print", run: start },
    ],
    Socials: socials,
    Sections: [
      page("About & socials", "/#about", <UserRound />),
      page("GitHub contributions", "/#contributions", <Icons.github />),
      page("Education", "/#education", <GraduationCap />),
      page("Newsletter", "/#newsletter", <Newspaper />),
    ],
  };

  const search = query.trim().toLowerCase();
  const results = Object.entries(groups).flatMap(([group, items]) =>
    items.filter(item => [group, item.label, item.detail, item.keywords]
      .join(" ").toLowerCase().includes(search))
      .map(item => ({ ...item, group }))
  );

  function choose(i: number) {
    const result = results[i];
    if (!result) return;
    close();
    result.run();
  }

  return (
    <>
      <DialogTitle className="sr-only">Search portfolio</DialogTitle>
      <DialogDescription className="sr-only">Use arrow keys to navigate and Enter to open.</DialogDescription>
      <div className={styles.header}>
        <Search size={20} strokeWidth={1.8} />
        <input autoFocus role="combobox" aria-expanded aria-controls="portfolio-results"
          aria-activedescendant={results[index] ? "result-" + index : undefined}
          aria-label="Search portfolio" placeholder="Search pages, projects, socials..."
          className="min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:font-normal placeholder:text-current/45"
          value={query}
          onChange={event => {
            setQuery(event.target.value);
            setIndex(0);
            list.current?.scrollTo(0, 0);
          }}
          onKeyDown={event => {
            if (event.nativeEvent.isComposing || !results.length) return;
            if (event.key === "Enter") choose(index);
            if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
            event.preventDefault();
            const next = (index + (event.key === "ArrowDown" ? 1 : -1) + results.length) % results.length;
            setIndex(next);
            if (next === 0) list.current?.scrollTo(0, 0);
            else document.getElementById("result-" + next)?.scrollIntoView({ block: "nearest" });
          }} />
        <DialogClose aria-label="Close search">ESC</DialogClose>
      </div>
      <div id="portfolio-results" role="listbox" aria-label="Results" ref={list} className={styles.list}>
        {results.map(({ label, group, detail, icon, external }, i) => (
          <div key={group + label + i} role="presentation">
            {group !== results[i - 1]?.group && <div className={styles.heading}>{group}</div>}
            <div id={"result-" + i} role="option" aria-selected={i === index}
              className={styles.option} onMouseMove={() => setIndex(i)} onClick={() => choose(i)}>
              <span aria-hidden="true" className={styles.icon}>{icon}</span>
              <span className="truncate">{label}</span>
              {detail && <span className={styles.detail}>{detail}</span>}
              {external && <ArrowUpRight size={16} className="shrink-0 opacity-50" />}
            </div>
          </div>
        ))}
        {!results.length && <p role="status" className="py-10 text-center text-muted-foreground">No matches found</p>}
      </div>
      <footer className={styles.footer}>
        <kbd><ArrowUp /></kbd><kbd><ArrowDown /></kbd> navigate
        <kbd className="ml-3"><CornerDownLeft /></kbd> open
        <kbd className="ml-auto">{/Mac|iPhone|iPad/.test(navigator.platform) ? <Command /> : "Ctrl"}</kbd>
        <kbd>K</kbd> toggle
      </footer>
    </>
  );
}
