import type { Config } from "@react-router/dev/config"
import { copyFile, readdir, rename, rmdir } from "node:fs/promises"
import path from "node:path"

type BuildEndParams = Parameters<NonNullable<Config["buildEnd"]>>[0]

export async function buildEnd({ reactRouterConfig }: BuildEndParams) {
  const clientDirectory = path.join(reactRouterConfig.buildDirectory, "client")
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
}
