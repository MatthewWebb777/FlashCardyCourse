"use client";

import { ClerkProvider } from "@clerk/nextjs";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { clerkAppearance, clerkDarkAppearance } from "@/lib/clerk-theme";

export function ClerkThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Use light theme as default until mounted to avoid hydration mismatch
  const appearance = mounted && resolvedTheme === "dark" 
    ? clerkDarkAppearance 
    : clerkAppearance;

  return (
    <ClerkProvider appearance={appearance}>
      {children}
    </ClerkProvider>
  );
}

