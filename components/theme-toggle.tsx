"use client";

import { Dropdown, Label } from "@heroui/react";
import { useTheme } from "next-themes";

type ThemeOption = "system" | "light" | "dark";

function SunIcon() {
  return (
    <svg aria-hidden className="size-4" viewBox="0 0 24 24">
      <path
        d="M12 4V2m0 20v-2m8-8h2M2 12h2m12.95 6.95 1.41 1.41M3.64 3.64l1.41 1.41m11.9-1.41-1.41 1.41M5.05 18.95l-1.41 1.41M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg aria-hidden className="size-4" viewBox="0 0 24 24">
      <path
        d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function SystemIcon() {
  return (
    <svg aria-hidden className="size-4" viewBox="0 0 24 24">
      <path
        d="M4 5h16v11H4zM10 19h4M8 19h8"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const current = (theme ?? "system") as ThemeOption;
  const effective = (resolvedTheme ?? "light") as "light" | "dark";

  const TriggerIcon =
    current === "system" ? SystemIcon : effective === "dark" ? MoonIcon : SunIcon;

  return (
    <Dropdown>
      <Dropdown.Trigger
        aria-label="Change color theme"
        className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-divider bg-default/60 text-foreground backdrop-blur outline-none transition-colors hover:bg-default/80 data-[pressed]:scale-95"
      >
        <TriggerIcon />
      </Dropdown.Trigger>
      <Dropdown.Popover>
        <Dropdown.Menu
          aria-label="Theme options"
          selectedKeys={new Set([current])}
          selectionMode="single"
          onAction={(key) => setTheme(String(key) as ThemeOption)}
        >
          <Dropdown.Item id="light" textValue="Light">
            <Dropdown.ItemIndicator />
            <SunIcon />
            <Label>Light</Label>
          </Dropdown.Item>
          <Dropdown.Item id="dark" textValue="Dark">
            <Dropdown.ItemIndicator />
            <MoonIcon />
            <Label>Dark</Label>
          </Dropdown.Item>
          <Dropdown.Item id="system" textValue="System">
            <Dropdown.ItemIndicator />
            <SystemIcon />
            <Label>System</Label>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
