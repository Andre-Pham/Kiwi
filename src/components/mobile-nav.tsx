import { font } from "@/components/ui/font"
import { useTheme } from "@/hooks"
import { cn } from "@/lib/utils"
import { useCallback, useEffect, useId, useRef } from "react"
import { createPortal } from "react-dom"
import { NavLink, useLocation } from "react-router-dom"
import { Button } from "./ui/button"

export function MobileNav({
  items,
  open,
  onOpenChange,
  className,
}: {
  items: { href: string; label: string }[]
  open: boolean
  onOpenChange: (open: boolean) => void
  className?: string
}) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuId = useId()
  const { toggleTheme } = useTheme()
  const { pathname } = useLocation()

  const close = useCallback(() => {
    if (menuRef.current?.contains(document.activeElement)) {
      buttonRef.current?.focus()
    }
    onOpenChange(false)
  }, [onOpenChange])

  useEffect(() => {
    if (!open) {
      return
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close()
      }
    }

    const mediaQuery = globalThis.matchMedia("(min-width: 40rem)")

    function onMediaChange() {
      if (mediaQuery.matches) {
        onOpenChange(false)
      }
    }

    globalThis.addEventListener("keydown", onKeyDown)
    mediaQuery.addEventListener("change", onMediaChange)

    return () => {
      globalThis.removeEventListener("keydown", onKeyDown)
      mediaQuery.removeEventListener("change", onMediaChange)
    }
  }, [open, onOpenChange, close])

  return (
    <>
      <Button
        ref={buttonRef}
        variant="ghost"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => onOpenChange(!open)}
        className={cn(
          "extend-touch-target relative z-50 h-8 touch-manipulation items-center justify-start gap-2.5 rounded-none !p-0 hover:bg-transparent focus-visible:bg-transparent active:bg-transparent dark:hover:bg-transparent",
          className,
        )}
      >
        <span
          aria-hidden="true"
          className="relative flex h-8 w-4 items-center justify-center"
        >
          <span className="relative block size-4">
            <span
              className="bg-foreground absolute top-0 left-0 block h-0.5 w-4 transition-transform duration-100 motion-reduce:transition-none forced-colors:bg-[CanvasText]"
              // Literal transform (not Tailwind) so the animation is smooth across all browsers and platforms
              style={{
                transform: open
                  ? "translateY(7px) rotate(-45deg)"
                  : "translateY(4px) rotate(0deg)",
              }}
            />
            <span
              className="bg-foreground absolute top-0 left-0 block h-0.5 w-4 transition-transform duration-100 motion-reduce:transition-none forced-colors:bg-[CanvasText]"
              style={{
                // Literal transform (not Tailwind) so the animation is smooth across all browsers and platforms
                transform: open
                  ? "translateY(7px) rotate(45deg)"
                  : "translateY(10px) rotate(0deg)",
              }}
            />
          </span>
        </span>

        <span className={font.label1}>Menu</span>
      </Button>

      {open &&
        createPortal(
          <div
            ref={menuRef}
            id={menuId}
            data-mobile-menu
            role="region"
            aria-label="Site menu"
            className="bg-background fixed inset-0 z-40 overflow-y-auto [-ms-overflow-style:none] [scrollbar-width:none] sm:hidden [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex flex-col gap-12 px-8 pt-26 pb-8">
              <nav aria-label="Main" className="flex flex-col gap-4">
                <p className={cn(font.label3, "text-muted-foreground")}>Menu</p>

                <ul className="flex flex-col gap-3">
                  {items.map((item) => (
                    <li key={item.href}>
                      <NavLink
                        to={item.href}
                        onClick={() => {
                          if (item.href === pathname) {
                            close()
                          }
                        }}
                        className="flex items-center gap-2"
                      >
                        <span className={font.title3}>{item.label}</span>
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex flex-col gap-4">
                <p className={cn(font.label3, "text-muted-foreground")}>
                  Actions
                </p>
                <div className="flex flex-col items-start gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      toggleTheme()
                      close()
                    }}
                    className="flex cursor-pointer text-left"
                  >
                    <span className={font.title3}>Toggle Theme</span>
                  </button>
                </div>
              </div>
            </div>
          </div>,
          globalThis.document.body,
        )}
    </>
  )
}
