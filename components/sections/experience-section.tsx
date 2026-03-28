import { Home, Leaf, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import type {
  ExperienceCard as ExperienceCardType,
  ExperienceContent,
} from "@/types/cms";

const icons = {
  temple: Leaf,
  concierge: Home,
  activity: Sparkles,
} as const;

function ExperienceCard({ card }: { card: ExperienceCardType }) {
  const Icon = icons[card.icon];
  return (
    <article className="flex flex-col gap-6 rounded-card bg-nuho-gray p-6 md:p-8">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-nuho-brown text-white">
        <Icon className="h-6 w-6" aria-hidden />
      </div>
      <div className="flex flex-col gap-4">
        <Heading level={3}>{card.title}</Heading>
        <Text variant="muted">{card.body}</Text>
      </div>
    </article>
  );
}

type Props = {
  data: ExperienceContent;
};

export function ExperienceSection({ data }: Props) {
  return (
    <section
      className="bg-white py-10"
      id="experience"
      aria-labelledby="exp-heading"
    >
      <Container>
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-4">
          <div className="flex flex-col gap-6 lg:w-[680px] lg:shrink-0 lg:pr-20 lg:pt-[200px]">
            <Heading level={2} id="exp-heading">
              {data.heading}
            </Heading>
            <Text variant="muted">{data.body}</Text>
            {data.cta && (
              <Button href={data.cta.href} variant="outline">
                {data.cta.label}
              </Button>
            )}
          </div>
          <div className="flex flex-col gap-5 lg:w-[664px]">
            {data.cards.map((card) => (
              <ExperienceCard key={card._key} card={card} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
