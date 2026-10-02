"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/src/components/ui/tooltip";
export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    let saved = "light";
    try {
      saved = localStorage.getItem("math-admin-theme") || "light";
    } catch {}
    const next = saved === "dark";
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  }, []);
  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("math-admin-theme", next ? "dark" : "light");
    } catch {}
  }
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          onClick={toggle}
          aria-label={
            dark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"
          }
          aria-pressed={dark}
        >
          {dark ? <Sun /> : <Moon />}
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        {dark ? "Giao diện sáng" : "Giao diện tối"}
      </TooltipContent>
    </Tooltip>
  );
}
