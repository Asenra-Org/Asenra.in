import Image from "next/image";
import { Reveal } from "./Motion";

export function ClientBrands() {
  return (
    <section aria-label="Brands we have built for" className="mx-auto max-w-[1200px] px-5 pt-14 md:pt-16">
      <Reveal>
        <p className="text-center text-[15px] text-muted">
          Brands we&apos;ve built for:
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-12 md:gap-16">
          <span
            aria-label="SKYNT"
            className="select-none text-[26px] font-medium leading-none tracking-[0.28em] text-[rgba(252,252,250,0.8)] transition-colors hover:text-ink md:text-[30px]"
            style={{ fontFamily: "var(--font-skynt), 'Times New Roman', serif" }}
          >
            SKYNT
          </span>

          <span className="relative size-14 shrink-0 overflow-hidden rounded-full transition-transform duration-300 hover:scale-105 md:size-16">
            <Image
              src="/clients/moriesh.jpg"
              alt="Moriesh"
              width={1254}
              height={1254}
              className="size-full scale-[1.03] object-cover"
            />
          </span>
        </div>
      </Reveal>
    </section>
  );
}
