import type { Metadata } from "next";
import { InternalShell } from "@/components/internal/InternalShell";

export const metadata: Metadata = {
  title: "Website Audit | Asenra",
  robots: { index: false, follow: false },
};

export default function AcquisitionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <InternalShell>{children}</InternalShell>;
}
