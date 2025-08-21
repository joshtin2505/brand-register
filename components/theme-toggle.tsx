"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { IconMoon, IconSun } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { TextShimmerWave } from "./ui/text-shimmer-wave";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Evitar problemas de hidratación
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <DropdownMenuItem
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      {resolvedTheme === "dark" ? (
        <>
          <IconSun className=" h-4 w-4 text-foreground" />
          <TextShimmerWave
            duration={1}
            spread={1}
            zDistance={1}
            scaleDistance={1.1}
            rotateYDistance={20}
          >
            Modo Claro
          </TextShimmerWave>
        </>
      ) : (
        <>
          <IconMoon className=" h-4 w-4 text-foreground" />
          <TextShimmerWave
            duration={1}
            spread={1}
            zDistance={1}
            scaleDistance={1.1}
            rotateYDistance={20}
          >
            Modo Oscuro
          </TextShimmerWave>
        </>
      )}
    </DropdownMenuItem>
  );
}

// Versión de botón independiente del toggle (por si acaso se necesita en otro lugar)
export function ThemeToggleButton() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button size="icon" variant="outline">
        <IconSun className="h-[1.2rem] w-[1.2rem]" />
      </Button>
    );
  }

  return (
    <Button
      size="icon"
      variant="outline"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      {resolvedTheme === "dark" ? (
        <IconSun className="h-[1.2rem] w-[1.2rem]" />
      ) : (
        <IconMoon className="h-[1.2rem] w-[1.2rem]" />
      )}
    </Button>
  );
}
