interface ShowcaseImageProps {
  src: string
  mobileSrc: string
  alt: string
  size: {
    width: number
    height: number
  }
  mobileSize: {
    width: number
    height: number
  }
}

export function ShowcaseImage({
  src,
  mobileSrc,
  alt,
  size,
  mobileSize,
}: ShowcaseImageProps) {
  return (
    <picture>
      <source
        media="(min-width: 40rem)"
        srcSet={src}
        width={size.width}
        height={size.height}
      />
      <img
        loading="lazy"
        src={mobileSrc}
        width={mobileSize.width}
        height={mobileSize.height}
        alt={alt}
        className="bg-muted mt-6 h-auto w-full rounded-xl border-2 object-cover"
      />
    </picture>
  )
}
