import { Button } from "@/components/ui/button"
import { font } from "@/components/ui/font"
import { Separator } from "@/components/ui/separator"
import { useDocumentTitle, useTheme } from "@/hooks"
import { cn } from "@/lib/utils"
import { Moon, Sun } from "lucide-react"
import { Link } from "react-router-dom"

const NAV_ITEMS = [
  { href: "/showcase", label: "Showcase" },
  { href: "/career", label: "Career" },
  { href: "/socials", label: "Socials" },
  { href: "/education", label: "Education" },
]

export function HomePage() {
  const { toggleTheme } = useTheme()
  useDocumentTitle("Andre Pham")

  return (
    <main className="bg-background">
      <div className="flex min-h-[80svh] flex-1 flex-col items-center p-8">
        <div className="min-h-0 flex-1" />

        <div className="w-fit max-w-full">
          <img
            src="/assets/computer-frog.png"
            alt="Cool frog typing on a laptop"
            className="bg-muted aspect-square w-14 max-w-full rounded-full object-cover min-[500px]:w-16 md:w-22"
          />

          <div className="mt-6">
            <h1 className="font-plus-jakarta-sans max-w-full font-black">
              <span className="sr-only select-none">Andre Pham</span>
              <span
                aria-hidden="true"
                className="block text-[2rem] leading-9 min-[500px]:hidden"
              >
                Andre Pham
              </span>
              <span
                aria-hidden="true"
                className="hidden leading-none whitespace-nowrap min-[500px]:block min-[500px]:text-[3rem] md:text-[4rem]"
              >
                andre<span className="italic">pham</span>.com
              </span>
            </h1>

            <p className={cn(font.body1, "mt-6 max-w-lg")}>
              I’m a mobile and fullstack developer who specialises in native
              iOS, Node.js, and React.
            </p>
          </div>

          <Separator className="mt-8" />

          <nav aria-label="Main" className="mt-8">
            <ul className="flex flex-wrap items-center gap-3 md:gap-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Button
                    className="font-gitlab-mono font-semibold"
                    variant="secondary"
                    size="sm"
                    asChild
                  >
                    <Link to={item.href}>{item.label}</Link>
                  </Button>
                </li>
              ))}

              <li>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                >
                  <Sun className="dark:hidden" aria-hidden="true" />
                  <Moon className="hidden dark:block" aria-hidden="true" />
                </Button>
              </li>
            </ul>
          </nav>
        </div>

        <div className="h-12" />

        <div className="min-h-0 flex-1" />
      </div>
    </main>
  )
}
