'use client';

import { useEffect, useState } from "react";

interface Props {
  text: string;
  averageDuration?: number;
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const TypeWriterScript: React.FC<Props> = ({ text, averageDuration }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const duration = averageDuration ? averageDuration : 3000;
  // Make the speed dependent on how long the text is.
  // The user shouldn't have to wait forever for really long text to come in.
  const averageTimeout = Math.floor(duration / Math.max(text.length, 1));

  useEffect(() => {
    setCurrentIndex(prefersReducedMotion() ? text.length : 0);
  }, [text]);

  useEffect(() => {
    if (currentIndex >= text.length) {
      return;
    }

    const timeout = Math.floor(Math.random() * averageTimeout);
    const timedFunction = setTimeout(() => {
      setCurrentIndex((index) => index + 1);
    }, timeout);

    // Return a cleanup function that cancels the timeout if the component unmounts.
    return () => clearTimeout(timedFunction);
  }, [averageTimeout, currentIndex, text]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split("").map((char, index) => (
          <span
            key={index}
            style={{ visibility: index < currentIndex ? "visible" : "hidden" }}
          >
            {char}
          </span>
        ))}
      </span>
    </>
  );
};

export default TypeWriterScript;
