"use client";

import dynamic from "next/dynamic";

export const ThemeToggle = dynamic(
  () => import("./theme-toggle").then((m) => ({ default: m.ThemeToggle })),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden
        className="inline-flex size-9 shrink-0 rounded-full border border-divider bg-default/60 backdrop-blur"
      />
    ),
  },
);
