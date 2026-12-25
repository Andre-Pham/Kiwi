import type { MetaDescriptor } from "react-router"

const origin = "https://www.andrepham.com"

interface PageMetaParams {
  path: string
  title: string
}

export function pageMeta(params: PageMetaParams): MetaDescriptor[] {
  const { path, title } = params
  const url = origin + path

  return [
    { title },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:url", content: url },
  ]
}
