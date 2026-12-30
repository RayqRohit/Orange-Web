import Link from "next/link";

interface FinalCtaSectionProps {
  title?: string;
  ctaLabel?: string;
  ctaHref?: string;
  elevated?: boolean;
}

export default function FinalCtaSection({
  title = "Ship AI faster with security built in.",
  ctaLabel = "Get Access",
  ctaHref = "/get-access",
  elevated = false,
}: FinalCtaSectionProps) {
  return (
    <section
      className={`relative ${
        elevated ? "z-20 " : ""
      }w-full bg-[#222222] px-2 pt-4 pb-8`}
    >
      <div className="relative z-10 w-full min-h-[420px] md:min-h-[680px] 2xl:min-h-[780px] rounded-[16px] overflow-hidden bg-[#ff7114]">
        <video
          preload="metadata"
          muted
          loop
          playsInline
          autoPlay
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        >
          <source src="/videos/cta-wave.mp4" type="video/mp4" />
        </video>

        <div className="relative z-10 w-full min-h-[420px] md:min-h-[680px] 2xl:min-h-[780px] grid grid-cols-1 md:grid-cols-[1fr_16px_minmax(0,50rem)_16px_minmax(0,22rem)_16px_1fr] 2xl:grid-cols-[1fr_16px_minmax(0,62rem)_16px_minmax(0,27rem)_16px_1fr] md:grid-rows-[18fr_16px_64fr_16px_18fr]">
          <div className="hidden md:block md:col-span-7 border-b border-white/25" />
          <div className="hidden md:block md:col-span-7 z-20 border-b border-white/25" />
          <div className="hidden md:block" />
          <div className="hidden md:block border-x border-white/25" />
          <div className="flex items-center px-6 sm:px-10 md:px-12 2xl:px-16 pt-12 pb-8 md:py-10">
            <h2 className="font-heading text-[34px] sm:text-[52px] md:text-[64px] 2xl:text-[82px] leading-[1.03] tracking-[-0.025em] text-black font-normal max-w-[660px] 2xl:max-w-[840px]">
              {title}
            </h2>
          </div>
          <div className="hidden md:block border-x border-white/25" />
          <div className="flex items-center justify-start md:justify-center px-6 sm:px-10 md:px-8 pb-12 md:py-10">
            <Link
              href={ctaHref}
              className="group inline-flex items-center gap-3 2xl:gap-4 h-[54px] 2xl:h-[64px] px-7 2xl:px-9 rounded-[4px] bg-black hover:bg-[#141414] text-white text-[15px] 2xl:text-[18px] font-medium whitespace-nowrap transition-colors"
            >
              <span>{ctaLabel}</span>
              <span className="inline-flex items-center justify-center w-[22px] h-[22px] 2xl:w-[26px] 2xl:h-[26px] rounded-full bg-[#ff7114] text-black transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          </div>
          <div className="hidden md:block border-x border-white/25" />
          <div className="hidden md:block" />
          <div className="hidden md:block md:col-span-7 z-20 border-t border-white/25" />
          <div className="hidden md:block md:col-span-7 border-t border-white/25" />
        </div>
      </div>
    </section>
  );
}
