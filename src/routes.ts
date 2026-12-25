import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes"

export default [
  index("routes/home.tsx"),

  layout("routes/page-layout.tsx", [
    route("showcase", "routes/showcase.tsx"),
    route("career", "routes/career.tsx"),
    route("socials", "routes/socials.tsx"),
    route("education", "routes/education.tsx"),
  ]),

  // Invalid paths redirect to root
  route("*", "routes/catchall.tsx"),
] satisfies RouteConfig
