"use client";

import { useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CmsImage } from "@/components/ui/cms-image";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import type { RoomPreviewContent } from "@/types/cms";

type Props = {
  data: RoomPreviewContent;
};

export function RoomPreviewSection({ data }: Props) {
  const [i, setI] = useState(0);
  const room = data.rooms[i];
  if (!room) return null;

  const next = useCallback(
    () => setI((v) => (v + 1) % data.rooms.length),
    [data.rooms.length],
  );
  const prev = useCallback(
    () => setI((v) => (v - 1 + data.rooms.length) % data.rooms.length),
    [data.rooms.length],
  );

  return (
    <section
      className="bg-white py-10"
      id="rooms"
      aria-labelledby="rooms-heading"
    >
      <Container>
        <div className="flex flex-col gap-12">
          <Heading level={2} id="rooms-heading">
            {data.sectionTitle}
          </Heading>

          {/* Tabs - Desktop */}
          <div className="hidden gap-6 md:flex">
            {data.rooms.map((r, idx) => (
              <button
                key={r._key}
                type="button"
                onClick={() => setI(idx)}
                className={`flex flex-1 items-center justify-center rounded-section px-4 py-4 text-tab transition-colors ${
                  idx === i
                    ? "bg-nuho-brown text-white"
                    : "bg-nuho-gray text-nuho-black hover:bg-nuho-gray/80"
                }`}
              >
                {r.name}
              </button>
            ))}
          </div>

          {/* Room Image with overlay */}
          <div className="relative flex min-h-[400px] items-end justify-between overflow-hidden rounded-section p-5 md:min-h-[720px]">
            <CmsImage
              image={room.image}
              fill
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 1360px"
            />

            <div className="relative z-10 flex max-w-[435px] flex-col gap-4 rounded-card bg-nuho-gray p-6 md:p-8">
              {room.description && (
                <Text variant="muted">{room.description}</Text>
              )}
              {room.cta && (
                <Button href={room.cta.href} variant="outline">
                  {room.cta.label}
                </Button>
              )}
            </div>

            {data.rooms.length > 1 && (
              <div className="relative z-10 hidden items-center gap-2 self-end md:flex">
                <button
                  type="button"
                  onClick={prev}
                  className="flex h-11 w-11 items-center justify-center rounded-full border-[1.4px] border-white/40 backdrop-blur-[50px] transition-colors hover:bg-white/20"
                  aria-label="Previous room"
                >
                  <ChevronLeft className="h-6 w-6 text-white" />
                </button>

                <div className="flex items-center gap-4 rounded-full border-[1.4px] border-white/40 px-4 py-3 backdrop-blur-[50px]">
                  {data.rooms.map((r, idx) => (
                    <button
                      key={r._key}
                      type="button"
                      onClick={() => setI(idx)}
                      aria-label={r.name}
                      aria-current={idx === i}
                      className={`h-3 w-3 rounded-full transition-all ${
                        idx === i
                          ? "bg-white"
                          : "bg-white/40 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={next}
                  className="flex h-11 w-11 items-center justify-center rounded-full border-[1.4px] border-white/40 backdrop-blur-[50px] transition-colors hover:bg-white/20"
                  aria-label="Next room"
                >
                  <ChevronRight className="h-6 w-6 text-white" />
                </button>
              </div>
            )}
          </div>

          {/* Mobile room cards */}
          <div className="flex flex-col gap-4 md:hidden">
            {data.rooms.map((r) => (
              <div
                key={r._key}
                className="overflow-hidden rounded-section bg-nuho-gray"
              >
                <div className="relative aspect-[358/400] w-full">
                  <CmsImage
                    image={r.image}
                    fill
                    className="object-cover"
                    sizes="100vw"
                  />
                </div>
                <div className="flex flex-col gap-3 p-5">
                  <Heading level={4}>{r.name}</Heading>
                  {r.description && (
                    <Text variant="muted">{r.description}</Text>
                  )}
                  {r.cta && (
                    <Button href={r.cta.href} variant="outline">
                      {r.cta.label}
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
