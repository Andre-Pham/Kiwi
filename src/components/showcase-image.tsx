interface ShowcaseImageProps {
  src: string
  mobileSrc: string
  alt: string
}

export function ShowcaseImage({ src, mobileSrc, alt }: ShowcaseImageProps) {
  return (
    <picture>
      <source media="(min-width: 40rem)" srcSet={src} />
      <img
        loading="lazy"
        src={mobileSrc}
        alt={alt}
        className="bg-muted mt-6 w-full rounded-xl border-2 object-cover"
      />
    </picture>
  )
}
