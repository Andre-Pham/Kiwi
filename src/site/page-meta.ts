import type { MetaDescriptor } from "react-router"

const origin = "https://www.andrepham.com"

interface PageMetaParams {
  path: string
  title: string
  description: string
}

export function pageMeta(params: PageMetaParams): MetaDescriptor[] {
  const { path, title, description } = params
  const url = origin + path

  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
  ]
}
