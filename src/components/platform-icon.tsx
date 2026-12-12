import type { Platform } from "@/content/career/platform"
import { assertUnreachable } from "@/utils"
import { Globe, Smartphone, Tablet, TabletSmartphone } from "lucide-react"

interface PlatformIconProps extends React.SVGProps<SVGSVGElement> {
  platform: Platform
}

export function PlatformIcon({
  platform,
  className,
  ...props
}: PlatformIconProps) {
  switch (platform) {
    case "mobile":
      return <Smartphone className={className} {...props} />
    case "tablet":
      return <Tablet className={className} {...props} />
    case "mobileAndTablet":
      return <TabletSmartphone className={className} {...props} />
    case "web":
      return <Globe className={className} {...props} />
    default:
      return assertUnreachable(platform)
  }
}
