"use client";

import { cn } from "@/lib/utils";
import {
  ArrowUp,
  Bug,
  Check,
  Copy,
  Trash2,
  Layers,
  ListChecks,
  Workflow,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import React, { useCallback, useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";

import type { ChatMessage, ProjectContext } from "./use-chat";
import { ChatContext, useChat as useChatContext } from "./chat-context"; // context
import { useChat as useChatHook } from "./use-chat"; // logic
const springTransition = { type: "spring", bounce: 0, duration: 0.3 } as const;

interface ChatProviderProps {
  projectContext?: ProjectContext;
  onFirstMessage?: () => void;
  children: React.ReactNode;
}

function ChatProvider({
  projectContext,
  onFirstMessage,
  children,
}: ChatProviderProps) {
  const chat = useChatHook({
    onFirstMessage,
    projectContext,
  });

  return (
    <ChatContext
      value={{
        state: {
          messages: chat.messages,
          isLoading: chat.isLoading,
        },
        actions: {
          sendMessage: chat.sendMessage,
          stopGeneration: chat.stopGeneration,
          reset: chat.reset,
        },
      }}
    >
      {children}
    </ChatContext>
  );
}

function GeminiLogo({ className }: { className?: string }) {
  const id = React.useId();
  const reducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient
          id={`gemini-grad-${id}`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#4285F4">
            {!reducedMotion && (
              <animate
                attributeName="stop-color"
                values="#4285F4;#EA4335;#FBBC05;#34A853;#4285F4"
                dur="4s"
                repeatCount="indefinite"
              />
            )}
          </stop>
          <stop offset="50%" stopColor="#9B72CB">
            {!reducedMotion && (
              <animate
                attributeName="stop-color"
                values="#9B72CB;#D96570;#F9AB00;#0F9D58;#9B72CB"
                dur="4s"
                repeatCount="indefinite"
              />
            )}
          </stop>
          <stop offset="100%" stopColor="#D96570">
            {!reducedMotion && (
              <animate
                attributeName="stop-color"
                values="#D96570;#FBBC05;#34A853;#4285F4;#D96570"
                dur="4s"
                repeatCount="indefinite"
              />
            )}
          </stop>
        </linearGradient>
      </defs>
      <path
        d="M14 0C14 7.732 7.732 14 0 14C7.732 14 14 20.268 14 28C14 20.268 20.268 14 28 14C20.268 14 14 7.732 14 0Z"
        fill={`url(#gemini-grad-${id})`}
      />
    </svg>
  );
}

function ThinkingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={springTransition}
      className="flex justify-start"
    >
      <div className="flex items-center gap-2 px-3 py-2 rounded-sm bg-muted/30">
        <GeminiLogo className="size-4" />
        <div className="flex items-center gap-1">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="size-1.5 rounded-full bg-muted-foreground/60"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.15,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function CopyResponse({ text }: { text: string }) {
  const [status, setStatus] = useState("Copy");
  useEffect(() => {
    if (status === "Copy") return;
    const timer = setTimeout(() => setStatus("Copy"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <button
      type="button"
      aria-live="polite"
      className="mt-1 inline-flex min-h-10 items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setStatus("Copied");
        } catch {
          setStatus("Copy failed");
        }
      }}
    >
      {status === "Copied" ? (
        <Check className="size-4" />
      ) : (
        <Copy className="size-4" />
      )}
      {status}
    </button>
  );
}

function ChatHeading() {
  const { state, actions } = useChatContext();
  return (
    <div className="flex items-center justify-between">
      <h2 className="flex items-center gap-2 font-semibold text-title">
        <GeminiLogo className="size-5" />
        Ask Gemini
      </h2>
      {state.messages.length > 0 && (
        <button
          type="button"
          onClick={actions.reset}
          disabled={state.isLoading}
          className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground disabled:opacity-50"
        >
          <Trash2 className="size-4" /> Clear chat
        </button>
      )}
    </div>
  );
}

function ChatMessage({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] px-3.5 py-2 rounded-lg text-sm bg-muted/50">
          {message.content}
        </div>
      </div>
    );
  }

  if (message.isStreaming && !message.content) {
    return <ThinkingIndicator />;
  }

  return (
    <div className="flex justify-start">
      <div className="px-3.5 py-2.5 rounded-lg bg-muted/30 text-sm max-w-[85%]">
        <ReactMarkdown
          components={{
            p: ({ children }) => (
              <p className="leading-relaxed not-first:mt-2">{children}</p>
            ),
            ul: ({ children }) => (
              <ul className="list-disc list-inside mt-2 space-y-1">
                {children}
              </ul>
            ),
            ol: ({ children }) => (
              <ol className="list-decimal list-inside mt-2 space-y-1">
                {children}
              </ol>
            ),
            code: ({ children }) => (
              <code className="bg-background/50 px-1.5 py-0.5 rounded text-xs font-mono">
                {children}
              </code>
            ),
            pre: ({ children }) => (
              <pre className="bg-background/50 p-3 rounded-md mt-2 overflow-x-auto text-xs">
                {children}
              </pre>
            ),
            strong: ({ children }) => (
              <strong className="font-semibold">{children}</strong>
            ),
          }}
        >
          {message.content}
        </ReactMarkdown>
        {!message.isStreaming && <CopyResponse text={message.content} />}
        {message.isStreaming && message.content && (
          <motion.span
            className="inline-block w-1.5 h-4 ml-0.5 bg-foreground/70 rounded-sm align-middle"
            animate={{ opacity: [1, 0] }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        )}
      </div>
    </div>
  );
}

function ChatMessages() {
  const { state } = useChatContext();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [state.messages]);

  return (
    <div
      ref={scrollRef}
      role="log"
      aria-label="Gemini conversation"
      className="flex max-h-[50vh] flex-col gap-3 overflow-y-auto [overflow-wrap:anywhere] empty:hidden"
    >
      {state.messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}
    </div>
  );
}

interface ChatInputProps {
  placeholder?: string;
  autoFocus?: boolean;
}

function ChatInput({ placeholder = "Ask Gemini", autoFocus }: ChatInputProps) {
  const { state, actions } = useChatContext();
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const canSubmit = input.trim() && !state.isLoading;

  const suggestedPrompts = [
    {
      label: "Tech stack",
      icon: Layers,
      prompt: "What technologies does this project use?",
    },
    {
      label: "Hardest bug",
      icon: Bug,
      prompt: "What was the hardest bug to fix?",
    },
    {
      label: "Key features",
      icon: ListChecks,
      prompt: "What are the key features?",
    },
    {
      label: "How it works",
      icon: Workflow,
      prompt: "How does this project work?",
    },
  ];

  useEffect(() => {
    if (autoFocus && !state.isLoading) {
      textareaRef.current?.focus();
    }
  }, [autoFocus, state.isLoading, state.messages.length]);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "inherit";
      const scrollHeight = textarea.scrollHeight;
      textarea.style.height = `${Math.min(scrollHeight, 200)}px`;
    }
  }, [input]);

  const handleSubmit = useCallback(
    (e?: React.FormEvent) => {
      e?.preventDefault();
      if (input.trim() && !state.isLoading) {
        actions.sendMessage(input.trim());
        setInput("");
        if (textareaRef.current) {
          textareaRef.current.style.height = "inherit";
        }
        requestAnimationFrame(() => {
          textareaRef.current?.focus();
        });
      }
    },
    [input, state.isLoading, actions],
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <AnimatePresence>
        {state.messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
          >
            {suggestedPrompts.map(({ label, icon: Icon, prompt }, i) => (
              <motion.button
                key={prompt}
                type="button"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ ...springTransition, delay: i * 0.05 }}
                onClick={() => actions.sendMessage(prompt)}
                className={cn(
                  "inline-flex items-center justify-center gap-1.5 rounded-full border border-border min-h-11 sm:min-h-9 px-2 sm:px-3 py-2 text-xs font-medium",
                  "cursor-pointer text-foreground hover:bg-muted hover:text-title transition-colors",
                )}
              >
                <Icon className="size-3.5 text-muted-foreground" aria-hidden />
                {label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit}>
        <div
          className={cn(
            "relative flex items-end",
            "rounded-2xl border border-border bg-background shadow-sm",
            "focus-within:border-blue-500/60 focus-within:ring-3 focus-within:ring-blue-500/10 transition-shadow",
          )}
        >
          <textarea
            aria-label="Ask Gemini about this project"
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className={cn(
              "w-full bg-transparent",
              "pl-4 pr-14 py-3.5 text-base sm:text-sm leading-6",
              "placeholder:text-muted-foreground",
              "focus:outline-none",
              "resize-none overflow-y-auto",
              "min-h-[40px] max-h-[80px]",
            )}
          />
          <motion.button
            aria-label="Send question"
            type="submit"
            disabled={!canSubmit}
            initial={false}
            animate={{
              opacity: canSubmit ? 1 : 0.3,
            }}
            whileHover={canSubmit ? { scale: 1.05 } : undefined}
            whileTap={canSubmit ? { scale: 0.95 } : undefined}
            transition={springTransition}
            className={cn(
              "absolute right-1 bottom-1",
              "size-11 flex items-center justify-center",
              "rounded-full cursor-pointer",
              "bg-foreground text-background",
              "disabled:cursor-not-allowed",
              "shadow-sm",
            )}
          >
            <ArrowUp className="size-4" strokeWidth={2.5} />
          </motion.button>
        </div>
      </form>
    </div>
  );
}

function ChatInputWrapper({ children }: { children: React.ReactNode }) {
  return <div className="shrink-0">{children}</div>;
}

export function ProjectChat(projectContext: ProjectContext) {
  return (
    <ChatProvider projectContext={projectContext}>
      <section className="flex w-full flex-col gap-3 px-4 py-5">
        <ChatHeading />
        <ChatMessages />
        <ChatInputWrapper>
          <ChatInput placeholder="Ask about this project…" autoFocus />
        </ChatInputWrapper>
      </section>
    </ChatProvider>
  );
}

export const ProjectCard = {
  ChatProvider,
  ChatMessages,
  ChatInput,
  ChatInputWrapper,
};
