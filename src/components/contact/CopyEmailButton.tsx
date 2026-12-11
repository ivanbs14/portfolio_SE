"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { EmailCopyMessages } from "@/messages/contact";

type CopyEmailButtonProps = {
  children: ReactNode;
  className: string;
  email: string;
  messages: EmailCopyMessages;
};

export function CopyEmailButton({
  children,
  className,
  email,
  messages,
}: CopyEmailButtonProps) {
  const [feedback, setFeedback] = useState<{ message: string } | null>(null);
  const isCopying = useRef(false);

  useEffect(() => {
    if (!feedback) return;

    const timeout = window.setTimeout(() => setFeedback(null), 2500);
    return () => window.clearTimeout(timeout);
  }, [feedback]);

  async function copyEmail() {
    if (isCopying.current) return;
    isCopying.current = true;

    let message = messages.success;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      message = messages.error;
    } finally {
      isCopying.current = false;
    }

    setFeedback({ message });
  }

  return (
    <div className="relative h-full">
      <button
        type="button"
        aria-label={`${messages.action} ${email}`}
        onClick={copyEmail}
        className={`${className} w-full cursor-pointer text-left`}
      >
        {children}
      </button>

      <span role="status" className="pointer-events-none absolute right-3 bottom-full z-10 mb-2">
        {feedback && (
          <span className="block rounded-md border border-foreground/20 bg-surface px-3 py-1.5 text-sm font-medium text-foreground shadow-lg">
            {feedback.message}
          </span>
        )}
      </span>
    </div>
  );
}
