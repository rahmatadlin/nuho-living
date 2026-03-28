import { Button } from "@/components/ui/button";
import { CmsImage } from "@/components/ui/cms-image";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import type { PropertiesContent } from "@/types/cms";

type Props = {
  data: PropertiesContent;
};

export function PropertiesSection({ data }: Props) {
  return (
    <section
      className="bg-white py-24"
      id="properties"
      aria-labelledby="properties-heading"
    >
      <Container>
        <div className="flex flex-col gap-12">
          <Heading level={2} id="properties-heading">
            {data.heading}
          </Heading>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {data.properties.map((p) => (
              <article
                key={p._key}
                className="flex flex-col overflow-hidden rounded-section"
              >
                <div className="relative h-[211px] w-full">
                  <CmsImage
                    image={p.image}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 668px"
                  />
                </div>
                <div className="flex flex-col gap-5 bg-nuho-gray p-5">
                  <div className="flex items-center gap-5">
                    <div
                      className="flex h-[100px] w-[100px] shrink-0 items-center justify-center rounded-full text-xs font-medium text-white"
                      style={{
                        backgroundColor: p.logoBg ?? "#8B817A",
                      }}
                      aria-hidden
                    >
                      {p.logo?.url ? (
                        <CmsImage
                          image={p.logo}
                          width={56}
                          height={28}
                          className="object-contain"
                          sizes="56px"
                        />
                      ) : (
                        <span className="text-sm tracking-wider opacity-70">
                          {p.name
                            .split(" ")
                            .map((w) => w[0])
                            .join("")}
                        </span>
                      )}
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      <Heading level={4}>{p.name}</Heading>
                      <Text variant="muted">{p.description}</Text>
                    </div>
                  </div>
                  {p.cta && (
                    <div className="flex justify-end">
                      <Button href={p.cta.href} variant="outline">
                        {p.cta.label}
                      </Button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
