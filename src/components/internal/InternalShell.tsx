import "@/styles/internal.css";

/**
 * Wraps the internal tools in the dark scheme they were built for. The public
 * site is light-only; this keeps the two from bleeding into each other.
 */
export function InternalShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-black text-zinc-50 [color-scheme:dark]">
      {children}
    </div>
  );
}
