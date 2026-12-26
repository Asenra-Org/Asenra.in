import type { Metadata } from "next";
import { InternalShell } from "@/components/internal/InternalShell";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <InternalShell>{children}</InternalShell>;
}
