import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import type { ReactNode } from "react"

interface DownloadButtonProps {
  fileName: string
  downloadName: string
  children: ReactNode
}

export function DownloadButton({
  fileName,
  downloadName,
  children,
}: DownloadButtonProps) {
  return (
    <Button asChild className="h-7 rounded-lg" variant="secondary" size="sm">
      <a
        href={`${import.meta.env.BASE_URL}downloads/${fileName}`}
        download={downloadName}
      >
        <Download />
        <span className="sr-only">Download </span>
        {children}
      </a>
    </Button>
  )
}
