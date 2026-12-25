"use client";

import { Convergence } from "convergence-ui";
import { themeEngine } from "@/lib/theme";

export default function ThemeEditor() {
  return <Convergence engine={themeEngine} syncStart={false} />;
}
