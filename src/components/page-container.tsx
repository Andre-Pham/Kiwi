import { MobileNav } from "@/components/mobile-nav"
import { font } from "@/components/ui/font"
import { Separator } from "@/components/ui/separator"
import { useTheme } from "@/hooks"
import { cn } from "@/lib/utils"
import { Moon, SunMedium } from "lucide-react"
import { useState } from "react"
import { Link, NavLink, Outlet, useLocation } from "react-router-dom"

const NAV_ITEMS = [
  { href: "/showcase", label: "Showcase" },
  { href: "/career", label: "Career" },
  { href: "/socials", label: "Socials" },
  { href: "/education", label: "Education" },
]

export function PageContainer() {
  const { toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const [previousPathname, setPreviousPathname] = useState(pathname)

  if (pathname !== previousPathname) {
    setPreviousPathname(pathname)
    setMenuOpen(false)
  }

  return (
    <div className="bg-background min-w-max">
      <header className="bg-background sticky top-0 z-50">
        <div className="absolute inset-x-0 top-full h-0.5 overflow-hidden">
          <div className="bg-background/20 h-full backdrop-blur-[256px] supports-[font:-apple-system-body]:h-8" />
        </div>

        <div className="mx-auto flex w-max items-center gap-8 px-8 py-6 whitespace-nowrap backdrop-filter-[opacity(1)]">
          <Link to="/" className="flex">
            <span className={cn(font.title5, "relative z-50")}>Andre Pham</span>
          </Link>

          <Separator orientation="vertical" className="relative z-50 min-h-6" />

          <div className="hidden items-center gap-6 sm:flex">
            <nav aria-label="Main">
              <ul className="flex items-center gap-6">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <NavLink
                      to={item.href}
                      className={({ isActive }) =>
                        cn("flex", isActive && "underline underline-offset-4")
                      }
                    >
                      <span className={font.body3}>{item.label}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="-m-1 cursor-pointer p-1"
            >
              <SunMedium className="size-4 dark:hidden" />
              <Moon className="hidden size-4 dark:block" />
            </button>
          </div>

          <MobileNav
            items={NAV_ITEMS}
            open={menuOpen}
            onOpenChange={setMenuOpen}
            className="sm:hidden"
          />
        </div>
      </header>

      <main
        inert={menuOpen}
        className="flex w-0 min-w-full flex-col items-center px-8 pb-12"
      >
        <Outlet />
      </main>
    </div>
  )
}
