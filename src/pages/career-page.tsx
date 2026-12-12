import { PlatformIcon } from "@/components/platform-icon"
import { ServicesLine } from "@/components/services-line"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge, BadgeGroup } from "@/components/ui/badge"
import { font } from "@/components/ui/font"
import { Link } from "@/components/ui/link"
import { Separator } from "@/components/ui/separator"
import { EmploymentHistory } from "@/content/career/employment-history"
import { useDocumentTitle } from "@/hooks"
import { cn } from "@/lib/utils"
import { TextAlignStart } from "lucide-react"

export function CareerPage() {
  useDocumentTitle("Career – Andre Pham")

  return (
    <div className="w-full max-w-2xl">
      <div className="mt-12">
        <h1 className={cn(font.display, "text-center")}>Career</h1>
      </div>

      {EmploymentHistory.map((employment, index) => (
        <div
          key={employment.company + employment.duration}
          className={cn("w-full max-w-2xl", index === 0 ? "mt-16" : "mt-6")}
        >
          <h2 className={font.title3}>{employment.title}</h2>

          <p className={cn(font.label1, "text-muted-foreground mt-2")}>
            {employment.company}
            {", "}
            {employment.duration}
          </p>

          <Accordion type="single" collapsible className="mt-4">
            <AccordionItem value="role">
              <AccordionTrigger>
                <span className="flex items-center gap-3">
                  <TextAlignStart aria-hidden="true" className="size-4.5" />
                  About the Role
                </span>
              </AccordionTrigger>
              <AccordionContent>
                {employment.description.split("\n").map((paragraph, index) => (
                  <p className={index > 0 ? "mt-2.5" : undefined} key={index}>
                    {paragraph}
                  </p>
                ))}
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {employment.projects.map((project) => (
            <Accordion
              key={project.title}
              type="single"
              collapsible
              className="mt-4"
            >
              <AccordionItem value="content">
                <AccordionTrigger>
                  <span className="flex items-center gap-3">
                    <PlatformIcon
                      platform={project.platform}
                      aria-hidden="true"
                      className="size-4.5"
                    />
                    {project.title}
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <p>{project.description}</p>
                  {project.links.map((link) => (
                    <Link key={link.url} className="mt-2.5" href={link.url}>
                      {link.label ?? link.shownUrl}
                    </Link>
                  ))}
                  {project.tags.length > 0 ? (
                    <BadgeGroup
                      className="mt-4"
                      role="list"
                      aria-label="Technologies"
                    >
                      {project.tags.map((tag) => (
                        <Badge key={tag} role="listitem">
                          {tag}
                        </Badge>
                      ))}
                    </BadgeGroup>
                  ) : null}
                  <ServicesLine
                    service="AWS"
                    services={project.awsServices}
                    className="mt-4"
                  />
                  <ServicesLine
                    service="GCP"
                    services={project.gcpServices}
                    className="mt-1"
                  />
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          ))}

          <Separator className="mt-7" />
        </div>
      ))}
    </div>
  )
}
