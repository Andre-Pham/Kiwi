import { DownloadButton } from "@/components/download-button"
import { font } from "@/components/ui/font"
import { Link } from "@/components/ui/link"
import { Separator } from "@/components/ui/separator"
import { useDocumentTitle } from "@/hooks"
import { cn } from "@/lib/utils"

export function EducationPage() {
  useDocumentTitle("Education – Andre Pham")

  return (
    <div>
      <div className="mt-12">
        <h1 className={cn(font.display, "text-center")}>Education</h1>
      </div>

      <div className="mt-16 w-full max-w-xl">
        <h2 className={font.title3}>
          Bachelor of Software Engineering (Honours)
        </h2>

        <p className={cn(font.mono1, "text-muted-foreground mt-4")}>
          Monash University, Mar 2020 – Nov 2023
        </p>

        <Separator className="mt-7" />
      </div>

      <div className="mt-6 w-full max-w-xl">
        <h2 className={font.title3}>First Class Honours</h2>

        <p className={cn(font.mono1, "text-muted-foreground mt-4")}>
          WAM: 88.255
          <br />
          GPA: 3.938
        </p>

        <Link
          className="mt-4"
          href="https://www.monash.edu/students/admin/assessments/results/wam"
        >
          Reading WAM
        </Link>

        <Link
          className="mt-2"
          href="https://www.monash.edu/students/admin/assessments/results/gpa"
        >
          Reading GPA
        </Link>

        <Separator className="mt-7" />
      </div>

      <div className="mt-6 w-full max-w-xl">
        <h2 className={font.title3}>Achievements</h2>

        <p className={cn(font.mono1, "text-muted-foreground mt-4")}>
          I was the Software Engineering Dux, was included in the Faculty of
          Engineering Dean’s Honour List every year of my degree, and have
          received multiple letters of commendation for my high academic
          performance.
        </p>

        <div className="mt-4.5 flex flex-col items-start gap-3">
          <DownloadButton
            fileName="dux_award.zip"
            downloadName="dux_award_andrepham.zip"
          >
            Dux Award
          </DownloadButton>

          <DownloadButton
            fileName="honour_list_inclusions.zip"
            downloadName="honour_list_inclusions_andrepham.zip"
          >
            Honour List Inclusions
          </DownloadButton>

          <DownloadButton
            fileName="letters_of_commendation.zip"
            downloadName="letters_of_commendation_andrepham.zip"
          >
            Letters of Commendation
          </DownloadButton>
        </div>

        <Separator className="mt-7" />
      </div>

      <div className="mt-6 w-full max-w-xl">
        <h2 className={font.title3}>Academic Transcript</h2>

        <Link
          className="mt-4"
          href="https://www.myequals.net/sharelink/0780a40a-9e70-420d-a905-31117d1a9388/0d22dbc1-5b1b-4d2a-99d8-8fda0d5e1b03"
        >
          Online academic transcript
        </Link>

        <Link
          className="mt-2"
          href="https://www.monash.edu/students/support/connect/official-documents/academic-transcripts"
        >
          What’s an academic transcript?
        </Link>

        <div className="mt-4.5 flex flex-col items-start gap-3">
          <DownloadButton
            fileName="academic_transcript_official.pdf"
            downloadName="academic_transcript_andrepham.pdf"
          >
            Transcript
          </DownloadButton>
        </div>

        <Separator className="mt-7" />
      </div>
    </div>
  )
}
