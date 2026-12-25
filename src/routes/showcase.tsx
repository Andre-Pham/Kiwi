import { ShowcasePage } from "@/pages/showcase-page"
import { pageMeta } from "@/site/page-meta"
import { pages } from "@/site/pages"
import type { MetaDescriptor } from "react-router"

export function meta(): MetaDescriptor[] {
  return pageMeta(pages.showcase)
}

export default ShowcasePage
