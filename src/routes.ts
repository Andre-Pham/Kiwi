import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes"
import { pages } from "./site/pages"

export default [
  index("routes/home.tsx"),

  layout("routes/page-layout.tsx", [
    route(pages.showcase.path, "routes/showcase.tsx"),
    route(pages.career.path, "routes/career.tsx"),
    route(pages.socials.path, "routes/socials.tsx"),
    route(pages.education.path, "routes/education.tsx"),
  ]),

  // Invalid paths redirect to root
  route("*", "routes/catchall.tsx"),
] satisfies RouteConfig
