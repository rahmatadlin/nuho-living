import { Button } from "@/components/ui/button";
import { CmsImage } from "@/components/ui/cms-image";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import type { StoriesGuidesContent } from "@/types/cms";

type Props = {
  data: StoriesGuidesContent;
};

export function StoriesGuidesSection({ data }: Props) {
  return (
    <section
      className="bg-white pb-10 pt-24"
      id="guides"
      aria-labelledby="guides-heading"
    >
      <Container>
        <div className="flex flex-col gap-12">
          <Heading level={2} id="guides-heading">
            {data.heading}
          </Heading>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.stories.map((story) => (
              <article
                key={story._key}
                className="flex flex-col overflow-hidden rounded-section border border-nuho-border"
              >
                <div className="relative h-[320px] w-full">
                  <CmsImage
                    image={story.image}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 438px"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-5 bg-nuho-gray p-5">
                  <div className="flex flex-col gap-4">
                    <Text variant="muted">{story.date}</Text>
                    <div className="flex flex-col gap-4">
                      <Heading level={4}>{story.title}</Heading>
                      <Text variant="muted" className="line-clamp-3">
                        {story.excerpt}
                      </Text>
                    </div>
                  </div>
                  {story.cta && (
                    <div className="mt-auto flex justify-end">
                      <Button href={story.cta.href} variant="outline">
                        {story.cta.label}
                      </Button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          {data.viewAllCta && (
            <div className="flex justify-end">
              <Button href={data.viewAllCta.href}>
                {data.viewAllCta.label}
              </Button>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
