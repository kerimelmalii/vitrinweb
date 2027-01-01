import { photoSrc, type Photo } from "@/data/photos";

export function PhotoImg({
  photo,
  sizes = "(min-width: 1024px) 560px, calc(100vw - 44px)",
  priority = false,
  className = "photo",
  decorative = false,
}: {
  photo: Photo;
  sizes?: string;
  priority?: boolean;
  className?: string;
  decorative?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- dosyalar önceden boyutlandırılmış WebP; görüntü optimizasyonu gerekmiyor
    <img
      className={className}
      src={photoSrc(photo.id)}
      srcSet={`${photoSrc(photo.id, 720)} 720w, ${photoSrc(photo.id)} 1248w`}
      sizes={sizes}
      width={1248}
      height={832}
      alt={decorative ? "" : photo.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      style={photo.pos ? { objectPosition: photo.pos } : undefined}
    />
  );
}
