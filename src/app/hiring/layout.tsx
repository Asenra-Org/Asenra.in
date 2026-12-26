import { InternalShell } from "@/components/internal/InternalShell";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <InternalShell>{children}</InternalShell>;
}
