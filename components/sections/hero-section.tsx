"use client";

import { useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CmsImage } from "@/components/ui/cms-image";
import type { HeroContent } from "@/types/cms";

type Props = {
  data: HeroContent;
};

export function HeroSection({ data }: Props) {
  const [i, setI] = useState(0);
  const slide = data.slides[i] ?? data.slides[0];
  if (!slide) return null;

  const next = useCallback(
    () => setI((v) => (v + 1) % data.slides.length),
    [data.slides.length],
  );
  const prev = useCallback(
    () => setI((v) => (v - 1 + data.slides.length) % data.slides.length),
    [data.slides.length],
  );

  return (
    <section
      className="bg-white px-4 pb-10 pt-[100px] lg:px-10"
      aria-label="Hero"
    >
      <div className="relative mx-auto flex min-h-[500px] w-full max-w-page items-end justify-between overflow-hidden rounded-section p-5 md:min-h-[760px]">
        <CmsImage
          image={slide.image}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />

        <div className="relative z-10 flex w-full flex-col gap-6 rounded-card bg-white p-6 md:max-w-[720px] md:p-8">
          <div className="flex flex-col gap-4">
            <h1 className="text-h1-mobile text-nuho-black md:text-h1">
              {data.title}
            </h1>
            <p className="max-w-[600px] text-body text-nuho-ink">
              {data.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button href={data.primaryCta.href}>{data.primaryCta.label}</Button>
            {data.secondaryCta && (
              <Button href={data.secondaryCta.href} variant="outline">
                {data.secondaryCta.label}
              </Button>
            )}
          </div>
        </div>

        {data.slides.length > 1 && (
          <div className="relative z-10 hidden items-center gap-2 self-end md:flex">
            <button
              type="button"
              onClick={prev}
              className="flex h-11 w-11 items-center justify-center rounded-full border-[1.4px] border-white/40 backdrop-blur-[50px] transition-colors hover:bg-white/20"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-6 w-6 text-white" />
            </button>

            <div className="flex items-center gap-4 rounded-full border-[1.4px] border-white/40 px-4 py-3 backdrop-blur-[50px]">
              {data.slides.map((s, idx) => (
                <button
                  key={s._key}
                  type="button"
                  onClick={() => setI(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  aria-current={idx === i}
                  className={`h-3 w-3 rounded-full transition-all ${
                    idx === i ? "bg-white" : "bg-white/40 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              className="flex h-11 w-11 items-center justify-center rounded-full border-[1.4px] border-white/40 backdrop-blur-[50px] transition-colors hover:bg-white/20"
              aria-label="Next slide"
            >
              <ChevronRight className="h-6 w-6 text-white" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
