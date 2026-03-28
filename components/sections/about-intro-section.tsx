import { Button } from "@/components/ui/button";
import { CmsImage } from "@/components/ui/cms-image";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import type { AboutIntroContent } from "@/types/cms";

type Props = {
  data: AboutIntroContent;
};

export function AboutIntroSection({ data }: Props) {
  return (
    <section
      className="min-h-[500px] overflow-hidden px-4 py-10 lg:px-10"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto flex max-w-page flex-col gap-6 lg:flex-row lg:items-end lg:gap-6">
        <div className="flex flex-1 flex-col gap-6 lg:pr-[72px]">
          <Heading level={2} id="about-heading">
            {data.heading}
          </Heading>
          <Text variant="muted">{data.body}</Text>
          {data.cta && (
            <Button href={data.cta.href} variant="outline">
              {data.cta.label}
            </Button>
          )}
        </div>
        <div className="relative aspect-[672/820] w-full overflow-hidden rounded-section lg:w-[672px] lg:shrink-0">
          <CmsImage
            image={data.image}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 672px"
          />
        </div>
      </div>
    </section>
  );
}
