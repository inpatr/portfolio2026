"use client";
import { useEffect, useState, useRef } from "react";

export function useTypewriter(
  text: string,
  speed = 50,
  start = true,
  onComplete?: () => void
) {
  const [displayed, setDisplayed] = useState("");
  const [index, setIndex] = useState(0);
  const completedRef = useRef(false);

  useEffect(() => {
    if (!start) return;
    if (index >= text.length) {
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete?.();
      }
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayed((prev) => prev + text[index]);
      setIndex((prev) => prev + 1);
    }, speed);

    return () => clearTimeout(timeout);
  }, [index, start, text, speed, onComplete]);

  return displayed;
}

