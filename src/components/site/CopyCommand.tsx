"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface CopyCommandProps {
  command: string;
  prompt?: string;
  label?: string;
  className?: string;
}

/** Sunken phosphor-green terminal command box with a real working [COPY] button. */
export function CopyCommand({
  command,
  prompt = "$ ",
  label = "Copy command",
  className,
}: CopyCommandProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  return (
    <div className={cn("cli-box", className)}>
      <pre className="cli-box__code">
        <span aria-hidden="true" className="cli-box__prompt">
          {prompt}
        </span>
        <code>{command}</code>
      </pre>
      <button
        type="button"
        onClick={handleCopy}
        className="cli-box__copy"
        aria-label={copied ? "Command copied" : label}
      >
        {copied ? "[✓ COPIED]" : "[COPY]"}
      </button>
    </div>
  );
}
