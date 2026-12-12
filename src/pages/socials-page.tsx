import { font } from "@/components/ui/font"
import { Link } from "@/components/ui/link"
import { useDocumentTitle } from "@/hooks"
import { cn } from "@/lib/utils"

export function SocialsPage() {
  useDocumentTitle("Socials – Andre Pham")

  return (
    <div>
      <div className="mt-12">
        <h1 className={cn(font.display, "text-center")}>Socials</h1>

        <div className="mt-16 w-full max-w-xl">
          <img
            src="/assets/andre-pham.jpg"
            alt="Photograph of Andre Pham"
            className="bg-muted h-64 w-full max-w-full rounded-xl object-cover"
          />

          <p className={cn(font.title3, "mt-4 wrap-anywhere")}>
            {"Contact me at "}
            <a
              href="mailto:andrekypham@gmail.com"
              className="underline underline-offset-2"
            >
              andrekypham@gmail.com
            </a>
          </p>

          <Link className="mt-4" href="https://www.linkedin.com/in/andrekypham">
            LinkedIn
          </Link>

          <Link className="mt-2.5" href="https://github.com/andre-pham">
            GitHub
          </Link>

          <Link className="mt-2.5" href="https://behance.net/andrepham">
            Behance
          </Link>
        </div>
      </div>
    </div>
  )
}
