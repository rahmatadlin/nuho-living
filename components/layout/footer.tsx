import Link from "next/link";
import { Instagram, MessageCircle, Globe } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Text } from "@/components/ui/text";
import type { FooterContent, SiteSettings } from "@/types/cms";

const iconMap = {
  instagram: Instagram,
  whatsapp: MessageCircle,
  google: Globe,
} as const;

type Props = {
  footer: FooterContent;
  settings: Pick<SiteSettings, "logoLabel" | "siteTitle">;
};

export function Footer({ footer, settings }: Props) {
  return (
    <footer className="bg-white px-4 pb-10 lg:px-10">
      <div className="mx-auto max-w-page">
        <div className="flex flex-col gap-8 rounded-section bg-[#F5F5F5] p-6 md:flex-row md:items-end md:justify-between md:p-8">
          <div className="flex flex-col gap-8">
            <span className="text-body text-nuho-black">
              {settings.logoLabel}
            </span>

            <div className="flex flex-col gap-2">
              <Text variant="muted">{footer.address}</Text>
              {footer.phone && (
                <Link
                  href={`tel:${footer.phone.replace(/\s/g, "")}`}
                  className="text-body text-nuho-muted hover:text-nuho-black"
                >
                  {footer.phone}
                </Link>
              )}
              {footer.email && (
                <Link
                  href={`mailto:${footer.email}`}
                  className="text-body text-nuho-muted hover:text-nuho-black"
                >
                  {footer.email}
                </Link>
              )}
            </div>

            <Text variant="light">{footer.copyright}</Text>

            <div className="flex gap-6">
              {footer.socials.map((s) => {
                const Icon = iconMap[s.icon];
                return (
                  <Link
                    key={s._key}
                    href={s.href}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-nuho-black transition-colors hover:border-nuho-black"
                    aria-label={s.platform}
                  >
                    <Icon className="h-[22px] w-[22px]" />
                  </Link>
                );
              })}
            </div>
          </div>

          <nav
            className="flex flex-wrap items-end gap-x-12 gap-y-3"
            aria-label="Footer navigation"
          >
            {footer.navLinks.map((l) => (
              <Link
                key={l.href + l.label}
                href={l.href}
                className="text-body text-nuho-black hover:opacity-70"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
