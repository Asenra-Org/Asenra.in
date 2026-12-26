import type { Metadata } from "next";
import { InternalShell } from "@/components/internal/InternalShell";
import { AuthProvider } from "@/lib/auth";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <InternalShell>{children}</InternalShell>
    </AuthProvider>
  );
}
