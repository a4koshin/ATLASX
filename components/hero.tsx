import Image from "next/image";
import Link from "next/link";

import { heroBrand, heroContent } from "@/constant/hero";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative flex min-h-[min(100svh,52rem)] flex-1 flex-col items-center overflow-hidden bg-transparent px-6 pb-24 pt-28 md:px-10 md:pb-32 md:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[4.5rem] flex justify-center md:top-24"
      >
        <div
          className="w-[min(96vw,68rem)] animate-[hero-watermark_1.1s_ease-out_both]"
          style={{
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.7) 42%, transparent 88%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.7) 42%, transparent 88%)",
          }}
        >
          <Image
            src={heroBrand.watermark.src}
            alt=""
            width={heroBrand.watermark.width}
            height={heroBrand.watermark.height}
            className="h-auto w-full opacity-[0.28]"
            priority
            unoptimized
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-[min(28vw,11rem)] flex w-full max-w-3xl flex-col items-center text-center md:mt-44">
        <h1 className="max-w-2xl animate-[hero-rise_0.8s_ease-out_0.15s_both] text-4xl font-semibold tracking-tight text-foreground md:text-5xl md:leading-[1.1]">
          {heroContent.title}
        </h1>

        <p className="mt-6 max-w-xl animate-[hero-rise_0.8s_ease-out_0.28s_both] text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
          {heroContent.description.before}{" "}
          <span className="font-semibold text-foreground">
            {heroContent.description.highlight}
          </span>{" "}
          {heroContent.description.after}
        </p>

        <div className="mt-10 flex w-full flex-col items-center gap-3 animate-[hero-rise_0.8s_ease-out_0.4s_both] sm:w-auto sm:flex-row">
          <Button
            nativeButton={false}
            render={<Link href={heroContent.primaryCta.href} />}
            className="h-auto w-full rounded-full bg-[#017BFF] px-6 py-3 text-sm font-medium text-white hover:bg-[#016AE0] sm:w-auto"
          >
            {heroContent.primaryCta.label}
          </Button>
          <Button
            nativeButton={false}
            render={<Link href={heroContent.secondaryCta.href} />}
            variant="outline"
            className="h-auto w-full rounded-full border-black/10 bg-transparent px-6 py-3 text-sm font-medium text-foreground hover:bg-black/[0.03] sm:w-auto"
          >
            {heroContent.secondaryCta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
