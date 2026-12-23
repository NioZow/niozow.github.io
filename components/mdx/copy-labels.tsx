"use client";

import { createContext, useContext } from "react";

type Labels = { copy: string; copied: string };

const CopyLabelsContext = createContext<Labels>({ copy: "Copy code", copied: "Copied" });

export function CopyLabelsProvider({ labels, children }: { labels: Labels; children: React.ReactNode }) {
  return <CopyLabelsContext.Provider value={labels}>{children}</CopyLabelsContext.Provider>;
}

export function useCopyLabels() {
  return useContext(CopyLabelsContext);
}
