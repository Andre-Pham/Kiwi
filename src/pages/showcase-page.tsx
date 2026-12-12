import { ShowcaseImage } from "@/components/showcase-image"
import { font } from "@/components/ui/font"
import { Link } from "@/components/ui/link"
import { Separator } from "@/components/ui/separator"
import { useDocumentTitle } from "@/hooks"
import { cn } from "@/lib/utils"

export function ShowcasePage() {
  useDocumentTitle("Showcase – Andre Pham")

  return (
    <div className="w-full max-w-2xl">
      <div className="mt-12">
        <h1 className={cn(font.display, "text-center")}>Showcase</h1>

        <div className="mt-16 w-full max-w-2xl">
          <h2 className={font.title3}>Everbound</h2>

          <p className={cn(font.mono1, "text-muted-foreground mt-4")}>
            An iOS roguelike RPG. Includes enemies and bosses to fight, NPCs to
            meet, and loot such as armour, accessories, weapons, items, and
            potions to collect.
          </p>

          <p className={cn(font.mono1, "text-muted-foreground mt-2")}>
            Everbound has received over 30,000 downloads and a global rating of
            4.6/5 on the App Store.
          </p>

          <Link className="mt-4" href="https://www.everbound.net/">
            Website
          </Link>

          <Link
            className="mt-2"
            href="https://www.youtube.com/watch?v=Zl3jHVbDxws"
          >
            Trailer
          </Link>

          <Link className="mt-2" href="https://apps.apple.com/app/id6499560058">
            Download
          </Link>

          <ShowcaseImage
            src="/assets/everbound-showcase.jpg"
            mobileSrc="/assets/everbound-showcase-mobile.jpg"
            size={{ width: 2300, height: 1000 }}
            mobileSize={{ width: 838, height: 1000 }}
            alt="Everbound gameplay on an iPhone"
          />

          <Separator className="mt-7" />
        </div>

        <div className="mt-6 w-full max-w-2xl">
          <h2 className={font.title3}>Zilliax UI</h2>

          <p className={cn(font.mono1, "text-muted-foreground mt-4")}>
            A set of modern UIKit views and extensions that you can copy and
            paste into your Swift apps.
          </p>

          <Link className="mt-4" href="https://github.com/Andre-Pham/Zilliax">
            GitHub
          </Link>

          <ShowcaseImage
            src="/assets/zilliax-showcase.jpg"
            mobileSrc="/assets/zilliax-showcase-mobile.jpg"
            size={{ width: 2000, height: 891 }}
            mobileSize={{ width: 1546, height: 1000 }}
            alt="Zilliax UI components"
          />

          <Separator className="mt-7" />
        </div>

        <div className="mt-6 w-full max-w-2xl">
          <h2 className={font.title3}>SwiftLocal</h2>

          <p className={cn(font.mono1, "text-muted-foreground mt-4")}>
            A Swift package for locally serialising, persisting, and restoring
            Swift objects. Features lazy migrations, transactions, and thread
            safety.
          </p>

          <p className={cn(font.mono1, "text-muted-foreground mt-2")}>
            SwiftLocal powers many of my apps, including Everbound (see above).
          </p>

          <Link
            className="mt-4"
            href="https://github.com/Andre-Pham/SwiftLocal"
          >
            GitHub
          </Link>

          <ShowcaseImage
            src="/assets/swift-local-showcase.jpg"
            mobileSrc="/assets/swift-local-showcase-mobile.jpg"
            size={{ width: 2299, height: 1000 }}
            mobileSize={{ width: 1433, height: 1000 }}
            alt="SwiftLocal code example"
          />

          <Separator className="mt-7" />
        </div>

        <div className="mt-6 w-full max-w-2xl">
          <h2 className={font.title3}>SwiftMath</h2>

          <p className={cn(font.mono1, "text-muted-foreground mt-4")}>
            A Swift math package with a focus on 2D geometry and being
            ergonomic.
          </p>

          <Link className="mt-4" href="https://github.com/Andre-Pham/SwiftMath">
            GitHub
          </Link>

          <Separator className="mt-7" />
        </div>

        <div className="mt-6 w-full max-w-2xl">
          <h2 className={font.title3}>andrepham.com</h2>

          <p className={cn(font.mono1, "text-muted-foreground mt-4")}>
            View this website’s source code using the link below.
          </p>

          <Link className="mt-4" href="https://github.com/Andre-Pham/Kiwi">
            GitHub
          </Link>

          <Separator className="mt-7" />
        </div>
      </div>
    </div>
  )
}
