import type { LinkDescriptor } from "react-router"

const fontMimeTypes = new Map([
  ["woff2", "font/woff2"],
  ["woff", "font/woff"],
  ["ttf", "font/ttf"],
  ["otf", "font/otf"],
])

/**
 * Builds a `<link rel="preload">` descriptor for a font file.
 *
 * Preloading makes the browser download the font straight away, in parallel with
 * the CSS. The font is then ready (and cached for later pages) by the time that
 * text is painted.
 */
export function fontPreload(href: string): LinkDescriptor {
  const { pathname } = new URL(href, "https://base.invalid")
  const extension = pathname.slice(pathname.lastIndexOf(".") + 1).toLowerCase()
  const type = fontMimeTypes.get(extension)

  if (type === undefined) {
    throw new Error("Unsupported font file for preload: " + href)
  }

  return {
    rel: "preload",
    as: "font",
    href,
    type,
    crossOrigin: "anonymous",
  }
}
