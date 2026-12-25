"use client";

import toast from "react-hot-toast";
import { playClickSound } from "@/components/ClickSound";

/** Copies text with sound and a toast. Resolves to whether it worked. */
export const copyText = async (text: string, message: string) => {
  playClickSound();
  try {
    await navigator.clipboard.writeText(text);
    toast.success(message, { id: "copy" });
    return true;
  } catch {
    toast.error("Your browser blocked the copy. Select the text instead.", { id: "copy" });
    return false;
  }
};
