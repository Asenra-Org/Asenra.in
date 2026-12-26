import Image from "next/image";
import { Reveal } from "./Motion";

export function ClientBrands() {
  return (
    <section aria-label="Brands we have worked with" className="mx-auto max-w-[1000px] px-5 pt-16 md:pt-20">
      <Reveal>
        <p className="text-center text-[15px] text-muted">
          Brands we&apos;ve built for:
        </p>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {/* SKYNT — HD vector serif wordmark */}
          <div className="flex items-center justify-between gap-5 rounded-[24px] border-t border-line bg-surface px-7 py-6">
            <div className="flex min-h-[52px] items-center">
              <span
                className="select-none text-[26px] font-medium leading-none tracking-[0.28em] text-[#FBFAFC] sm:text-[28px]"
                style={{ fontFamily: "var(--font-skynt), 'Times New Roman', serif" }}
              >
                SKYNT
              </span>
            </div>
            <div className="text-right">
              <p className="text-[14px] text-ink">SKYNT</p>
              <p className="text-[12.5px] text-muted">Brand &amp; Web Experience</p>
            </div>
          </div>

          {/* Moriesh — 1254x1254 crisp circular badge */}
          <div className="flex items-center justify-between gap-5 rounded-[24px] border-t border-line bg-surface px-7 py-6">
            <div className="flex items-center gap-4">
              <span className="relative size-[52px] shrink-0 overflow-hidden rounded-full ring-1 ring-white/15">
                <Image
                  src="/clients/moriesh.jpg"
                  alt="Moriesh — Defined by Taste"
                  width={1254}
                  height={1254}
                  className="size-full scale-[1.03] object-cover"
                />
              </span>
              <span className="text-[20px] font-medium tracking-[-0.03em] text-ink">
                Moriesh
              </span>
            </div>
            <div className="text-right">
              <p className="text-[13px] text-muted">Defined by Taste</p>
              <p className="text-[12px] text-muted/75">ESTD 2026</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
