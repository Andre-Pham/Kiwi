import type { Config } from "@react-router/dev/config"
import { buildEnd } from "./src/urls/build-end"

export default {
  appDirectory: "src",
  ssr: false,
  prerender: ({ getStaticPaths }) => getStaticPaths(),
  buildEnd,
} satisfies Config
