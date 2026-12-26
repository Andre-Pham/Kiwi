import { ThemeProvider } from "@/hooks"
import { fontPreload } from "@/site/font-preload"
import { pages } from "@/site/pages"
import type { ReactNode } from "react"
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  type LinkDescriptor,
  type MetaDescriptor,
} from "react-router"
import "./index.css"
import applyThemeScript from "./site/apply-theme.js?raw"
import stripHtmlScript from "./site/strip-html.js?raw"

export function meta(): MetaDescriptor[] {
  return [
    { title: pages.home.title },
    { name: "description", content: pages.home.description },
  ]
}

export function links(): LinkDescriptor[] {
  // Every font is always preloaded on every page
  return [
    fontPreload("/fonts/cal-sans-text-variable.woff2"),
    fontPreload("/fonts/plus-jakarta-sans-variable.woff2"),
    fontPreload("/fonts/plus-jakarta-sans-italic-variable.woff2"),
    fontPreload("/fonts/gitlab-mono.woff2"),
    fontPreload("/fonts/eina-01-bold.woff2"),
    fontPreload("/fonts/inter-variable.woff2"),
  ]
}

export function Layout({ children }: { children: ReactNode }) {
  // https://evilmartians.com/chronicles/how-to-favicon-in-2021-six-files-that-fit-most-needs
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <link
          rel="icon"
          href="/assets/favicon.ico"
          sizes="32x32"
          type="image/x-icon"
        />
        <link
          rel="icon"
          href="/assets/favicon.png"
          sizes="128x128"
          type="image/png"
        />
        <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <Meta />
        <Links />
        <script dangerouslySetInnerHTML={{ __html: stripHtmlScript }} />
        <script dangerouslySetInnerHTML={{ __html: applyThemeScript }} />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export function HydrateFallback() {
  return (
    <noscript>
      <meta httpEquiv="refresh" content="0; URL=/" />
      <a href="/">Go to the home page</a>
    </noscript>
  )
}

export default function Root() {
  return (
    <ThemeProvider>
      <Outlet />
    </ThemeProvider>
  )
}
