type StayImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function StayImage({ src, alt, className, priority }: StayImageProps) {
  return (
    // Placeholders and future licensed photos share this one image field.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
    />
  );
}
