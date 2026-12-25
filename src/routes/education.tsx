import { EducationPage } from "@/pages/education-page"
import { pageMeta } from "@/site/page-meta"
import { pages } from "@/site/pages"
import type { MetaDescriptor } from "react-router"

export function meta(): MetaDescriptor[] {
  return pageMeta(pages.education)
}

export default EducationPage
