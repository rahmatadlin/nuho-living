import Image from "next/image";
import type { SanityImage } from "@/types/cms";

type Props = {
  image: SanityImage;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
};

export function CmsImage({
  image,
  className = "",
  sizes = "100vw",
  priority,
  fill,
  width,
  height,
}: Props) {
  const src = image.url ?? "";
  if (!src) {
    return (
      <div
        className={`bg-nuho-gray ${className}`.trim()}
        role="img"
        aria-label={image.alt ?? ""}
      />
    );
  }
  if (fill) {
    return (
      <Image
        src={src}
        alt={image.alt ?? ""}
        fill
        className={className}
        sizes={sizes}
        priority={priority}
      />
    );
  }
  return (
    <Image
      src={src}
      alt={image.alt ?? ""}
      width={width ?? 1200}
      height={height ?? 800}
      className={className}
      sizes={sizes}
      priority={priority}
    />
  );
}
