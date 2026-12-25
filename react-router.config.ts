import type { Config } from "@react-router/dev/config"
import { copyFile, readdir, rename, rmdir } from "node:fs/promises"
import path from "node:path"

export default {
  appDirectory: "src",
  ssr: false,
  prerender: ({ getStaticPaths }) => getStaticPaths(),
  async buildEnd({ reactRouterConfig }) {
    // Flatten index.html files, e.g. page/index.html becomes page.html
    // This results in the app serving pages without a trailing slash redirect
    const clientDirectory = path.join(
      reactRouterConfig.buildDirectory,
      "client",
    )
    const entries = await readdir(clientDirectory, { withFileTypes: true })
    for (const entry of entries) {
      if (!entry.isDirectory()) {
        continue
      }
      const directory = path.join(clientDirectory, entry.name)
      const files = await readdir(directory)
      if (!files.includes("index.html")) {
        continue
      }
      await rename(path.join(directory, "index.html"), directory + ".html")
      if (files.length === 1) {
        await rmdir(directory)
      }
    }
    await copyFile(
      path.join(clientDirectory, "__spa-fallback.html"),
      path.join(clientDirectory, "404.html"),
    )
  },
} satisfies Config
