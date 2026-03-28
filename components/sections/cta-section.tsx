import { Button } from "@/components/ui/button";
import { CmsImage } from "@/components/ui/cms-image";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import type { CtaBannerContent } from "@/types/cms";

type Props = {
  data: CtaBannerContent;
};

export function CtaSection({ data }: Props) {
  return (
    <section className="bg-white py-10" id="cta" aria-labelledby="cta-heading">
      <Container>
        <div className="relative flex items-center overflow-hidden rounded-section px-5 py-10 md:px-5 md:py-10">
          <CmsImage
            image={data.backgroundImage}
            fill
            className="object-cover"
            sizes="(max-width: 1440px) 100vw, 1360px"
          />

          <div className="relative z-10 flex max-w-[505px] flex-col gap-6 rounded-card bg-white p-6 md:p-8">
            <div className="flex flex-col gap-4">
              <Heading level={3} id="cta-heading">
                {data.title}
              </Heading>
              {data.subtitle && <Text variant="muted">{data.subtitle}</Text>}
            </div>
            <div className="flex flex-wrap items-center gap-4">
              {data.primaryCta && (
                <Button href={data.primaryCta.href}>
                  {data.primaryCta.label}
                </Button>
              )}
              {data.secondaryCta && (
                <Button href={data.secondaryCta.href} variant="outline">
                  {data.secondaryCta.label}
                </Button>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
