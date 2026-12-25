import { HomePage } from "@/pages/home-page"
import { pageMeta } from "@/site/page-meta"
import { pages } from "@/site/pages"
import type { MetaDescriptor } from "react-router"

export function meta(): MetaDescriptor[] {
  return pageMeta(pages.home)
}

export default HomePage
