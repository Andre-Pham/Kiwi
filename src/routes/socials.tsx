import { SocialsPage } from "@/pages/socials-page"
import { pageMeta } from "@/site/page-meta"
import { pages } from "@/site/pages"
import type { MetaDescriptor } from "react-router"

export function meta(): MetaDescriptor[] {
  return pageMeta(pages.socials)
}

export default SocialsPage
