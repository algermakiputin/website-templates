import Image from "next/image";

interface PlaceholderImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  objectFit?: "cover" | "contain" | "fill" | "none" | "scale-down";
  priority?: boolean;
  placeholderLabel?: string;
}

export default function PlaceholderImage({
  src,
  alt,
  fill = false,
  width,
  height,
  className = "",
  objectFit = "cover",
  priority = false,
}: PlaceholderImageProps) {
  const objectFitClass = {
    cover: "object-cover",
    contain: "object-contain",
    fill: "object-fill",
    none: "object-none",
    "scale-down": "object-scale-down",
  }[objectFit];

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className={`${objectFitClass} ${className}`}
        priority={priority}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? 800}
      height={height ?? 600}
      className={`${objectFitClass} ${className}`}
      priority={priority}
    />
  );
}
