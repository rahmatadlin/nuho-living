import { CmsImage } from "@/components/ui/cms-image";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import type { DiscoverBinginContent } from "@/types/cms";

type Props = {
  data: DiscoverBinginContent;
};

export function DiscoverBinginSection({ data }: Props) {
  return (
    <section
      className="bg-white py-10"
      id="discover"
      aria-labelledby="discover-heading"
    >
      <Container>
        <div className="flex flex-col gap-12">
          <Heading level={2} id="discover-heading">
            {data.heading}
          </Heading>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {data.items.map((item) => (
              <article
                key={item._key}
                className="group relative h-[500px] overflow-hidden rounded-section md:h-[720px]"
              >
                <CmsImage
                  image={item.image}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="flex flex-col gap-4 rounded-card bg-nuho-gray p-6 md:p-8">
                    <Heading level={4}>{item.title}</Heading>
                    <Text variant="muted">{item.description}</Text>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
