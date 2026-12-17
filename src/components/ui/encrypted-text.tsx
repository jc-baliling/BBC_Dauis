"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";

type EncryptedTextProps = {
  text: string;
  className?: string;
  /**
   * Time in milliseconds between revealing each subsequent real character.
   * Lower is faster. Defaults to 50ms per character.
   */
  revealDelayMs?: number;
  /** Optional custom character set to use for the gibberish effect. */
  charset?: string;
  /**
   * Time in milliseconds between gibberish flips for unrevealed characters.
   * Lower is more jittery. Defaults to 50ms.
   */
  flipDelayMs?: number;
  /** CSS class for styling the encrypted/scrambled characters */
  encryptedClassName?: string;
  /** CSS class for styling the revealed characters */
  revealedClassName?: string;
};

const DEFAULT_CHARSET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-={}[];:,.<>/?";

function generateRandomCharacter(charset: string): string {
  const index = Math.floor(Math.random() * charset.length);
  return charset.charAt(index);
}

function generateGibberishPreservingSpaces(
  original: string,
  charset: string,
): string {
  if (!original) return "";
  let result = "";
  for (let i = 0; i < original.length; i += 1) {
    const ch = original[i];
    result += ch === " " ? " " : generateRandomCharacter(charset);
  }
  return result;
}

export const EncryptedText: React.FC<EncryptedTextProps> = ({
  text,
  className,
  revealDelayMs = 50,
  charset = DEFAULT_CHARSET,
  flipDelayMs = 50,
  encryptedClassName,
  revealedClassName,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  const [frame, setFrame] = useState({ value: text, revealed: text.length });

  useEffect(() => {
    if (!isInView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const start = performance.now();
    let timer: number;
    function update() {
      const revealed = Math.floor((performance.now() - start) / Math.max(1, revealDelayMs));
      const value = text.slice(0, revealed) +
        generateGibberishPreservingSpaces(text.slice(revealed), charset);
      setFrame({ value, revealed });
      if (revealed < text.length) timer = window.setTimeout(update, flipDelayMs);
    }
    timer = window.setTimeout(update, 0);
    return () => window.clearTimeout(timer);
  }, [isInView, text, revealDelayMs, charset, flipDelayMs]);

  return (
    <motion.span ref={ref} className={cn(className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        <span className={revealedClassName}>{frame.value.slice(0, frame.revealed)}</span>
        <span className={encryptedClassName}>{frame.value.slice(frame.revealed)}</span>
      </span>
    </motion.span>
  );
};