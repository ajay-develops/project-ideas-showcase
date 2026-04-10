"use client";

import { useMemo } from "react";
import { Button } from "@heroui/react";
import { useTheme } from "next-themes";

type ThemeOption = "system" | "light" | "dark";

const order: ThemeOption[] = ["system", "light", "dark"];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const current = (theme ?? "system") as ThemeOption;
  const label = useMemo(() => {
    if (current === "dark") return "Theme: dark";
    if (current === "light") return "Theme: light";
    return "Theme: system";
  }, [current]);

  return (
    <Button
      className="hidden sm:inline-flex"
      variant="secondary"
      onPress={() => {
        const index = order.indexOf(current);
        const next = order[(index + 1) % order.length];
        setTheme(next);
      }}
    >
      {label}
    </Button>
  );
}
