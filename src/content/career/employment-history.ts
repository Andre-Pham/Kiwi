import type { Employment } from "./employment"

export const EmploymentHistory: Employment[] = [
  {
    title: "Senior Fullstack Developer",
    company: "Contour",
    duration: "Aug 2025 – Present",
    description:
      "As the senior developer for the software engineering team at Contour, I lead the development of the Contour Learning Portal. I am responsible for or involved in every aspect of its development, including technical direction and architecture, implementation, infrastructure, security, design, features, QA, deployment and reliability, stakeholder management, engineering team leadership, and more.",
    projects: [
      {
        platform: "web",
        title: "Contour Learning Portal",
        description:
          "A student learning portal which provides access to the Contour Ecosystem including learning resources, class recordings, consultations, trial bookings, enrolments, class schedules, and more. The platform also provides role-specific portals and functionality for administrators, tutors, guardians, finance, and operations staff.",
        links: [
          {
            label: "Website",
            shownUrl: "contour.com.au/learning-portal",
            url: "https://www.contour.com.au/learning-portal",
          },
        ],
        tags: [
          "TypeScript",
          "Go",
          "Next.js",
          "React",
          "Node.js",
          "Supabase",
          "PostgreSQL",
          "Prisma",
          "AWS",
          "GCP",
          "Shadcn/UI",
          "Tailwind CSS",
          "TanStack Query",
          "Turborepo",
          "PNPM Workspaces",
          "SST",
          "Vercel",
          "Google APIs",
          "Twilio",
          "SendGrid",
          "Mux",
          "Stripe",
          /*
          Honourable mentions:
          - GitHub Actions
          - Mixpanel
          - Sentry
          - Vitest
          */
        ],
        awsServices: ["ECS", "Fargate", "ECR", "ELB", "API Gateway", "others"],
        gcpServices: ["Pub/Sub"],
      },
    ],
  },
  {
    title: "iOS Developer",
    company: "Monash University",
    department: "Department of Human Centred Computing",
    duration: "Jan 2024 – Present",
    description:
      "I am the developer for AuslanSpell, having led and developed all aspects of the app, including the design, features, UI/UX, 3D scene, animation rendering and blending, and data persistence.",
    projects: [
      {
        platform: "mobileAndTablet",
        title: "AuslanSpell",
        description:
          "An iOS app that converts any text prompt into an animated, interactive 3D model performing the prompt in Auslan fingerspelling. Includes playback and camera controls, and various quiz modes.",
        links: [
          /*
          {
            label: "GitHub",
            shownUrl: "github.com/monash-assistive-tech/auslan-spell-ios",
            url: "https://github.com/monash-assistive-tech/auslan-spell-ios",
          },
          */
          {
            label: "Demo",
            shownUrl: "andrepham.com/assets/auslan-spell-ios-demo.mp4",
            // Re-encoded from a 34.5 MB iPhone screen recording (same resolution)
            // Input can be .mov or .mp4:
            // ffmpeg -i in.mov -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -an -movflags +faststart out.mp4
            url: "/assets/auslan-spell-ios-demo.mp4",
          },
          {
            label: "Paper",
            shownUrl: "dl.acm.org/doi/10.1145/3772318.3791563",
            url: "https://dl.acm.org/doi/10.1145/3772318.3791563",
          },
        ],
        tags: [
          "Swift",
          "UIKit",
          "SwiftLocal",
          "SceneKit",
          "Zilliax",
          /*
          Honourable mentions:
          - XCTest
          */
        ],
        awsServices: [],
        gcpServices: [],
      },
    ],
  },
  {
    title: "Fullstack Developer",
    company: "Optizmo Technologies",
    duration: "Jun 2024 – Aug 2025",
    description:
      "As a fullstack developer at Optizmo, I practised and contributed to all aspects of the PostLever, Access, and ZeroDual platforms, including frontend, backend, security, overall system architecture, database design, AWS infrastructure, CI/CD, and more.",
    projects: [
      {
        platform: "web",
        title: "PostLever",
        description:
          "A platform used by affiliates to operate enterprise email orchestration for high-volume senders.",
        links: [
          {
            label: "Website",
            shownUrl: "optizmo.com/products/postlever",
            url: "https://optizmo.com/products/postlever/",
          },
        ],
        tags: [
          "TypeScript",
          "Go",
          "Vite",
          "React",
          "Node.js",
          "Koa",
          "Inversify",
          "Routing Controllers",
          "PostgreSQL",
          "TypeORM",
          "Redis",
          "ClickHouse",
          "AWS",
          "Shadcn/UI",
          "Tailwind CSS",
          "Redux",
          "Nx",
          "PNPM Workspaces",
          "Terraform",
          /*
          Honourable mentions:
          - GitLab CI/CD Pipelines
          - Jest
          - Sentry
          - Vitest
          */
        ],
        awsServices: [
          "EC2",
          "ECS",
          "Fargate",
          "ECR",
          "ELB",
          "S3",
          "RDS",
          "SQS",
          "SNS",
          "Cognito",
          "others",
        ],
        gcpServices: [],
      },
      {
        platform: "web",
        title: "Access",
        description:
          "A platform used by affiliates to manage and process advertiser-provided suppression lists, comply with opt-out requirements, and access analytics for their email campaigns.",
        links: [
          {
            label: "Website",
            shownUrl: "app.optizmo.com",
            url: "https://app.optizmo.com/",
          },
        ],
        tags: [
          "TypeScript",
          "Vite",
          "React",
          "Node.js",
          "Koa",
          "Inversify",
          "Routing Controllers",
          "PostgreSQL",
          "TypeORM",
          "Redis",
          "AWS",
          "Material UI",
          "Redux",
          "Nx",
          "PNPM Workspaces",
          "Terraform",
          /*
          Honourable mentions:
          - GitLab CI/CD Pipelines
          - Jest
          - Sentry
          - Storybook
          - Vitest
          - Zendesk
          */
        ],
        awsServices: [
          "EC2",
          "ECS",
          "ECR",
          "ELB",
          "S3",
          "RDS",
          "SQS",
          "SNS",
          "Cognito",
          "others",
        ],
        gcpServices: [],
      },
      {
        platform: "web",
        title: "ZeroDual",
        description:
          "A platform that enables law firms to identify and resolve dual representation issues in mass tort and multidistrict litigation (MDL) cases.",
        links: [
          {
            label: "Website",
            shownUrl: "zerodual.com",
            url: "https://www.zerodual.com/",
          },
        ],
        tags: [
          "TypeScript",
          "Vite",
          "React",
          "Node.js",
          "Koa",
          "Inversify",
          "Routing Controllers",
          "PostgreSQL",
          "TypeORM",
          "Redis",
          "AWS",
          "Material UI",
          "Redux",
          "Nx",
          "PNPM Workspaces",
          "Terraform",
          /*
          Honourable mentions:
          - GitLab CI/CD Pipelines
          - Jest
          - Sentry
          - Storybook
          - Vitest
          */
        ],
        awsServices: [
          "EC2",
          "ECS",
          "ECR",
          "ELB",
          "S3",
          "RDS",
          "SQS",
          "SNS",
          "Cognito",
          "others",
        ],
        gcpServices: [],
      },
    ],
  },
  {
    title: "iOS Developer",
    company: "Cerulean Labs",
    duration: "Jul 2021 – Nov 2023",
    description:
      "As an iOS developer at Cerulean Labs, I worked on all areas of the iPad Codesign app including the UI, rendering, core application logic, application architecture, data serialisation, and more. I developed many of the app’s core features including its 3D editing tools, 2D vector editing tools, the 2D vector rendering engine, and more.",
    projects: [
      {
        platform: "tablet",
        title: "Codesign",
        description:
          "An iPad app for architects that bridges traditional sketching and advanced BIM workflows (i.e. you design buildings in 2D and 3D). Includes 2D sketching, 2D vector editing, 3D modelling and visualisation, building design, space planning, site planning, sun studies, compliance checks, exporting to other platforms, and more.",
        links: [
          {
            label: undefined,
            shownUrl: "Codesign unfortunately closed down in 2024.",
            url: "https://www.linkedin.com/posts/codesign-3d_following-an-extensive-internal-review-including-activity-7213547981864632320-On6R/",
          },
          {
            label: "LinkedIn",
            shownUrl: "linkedin.com/company/codesign-3d/posts/",
            url: "https://www.linkedin.com/company/codesign-3d/posts/",
          },
          {
            label: "Demo",
            shownUrl: "vimeo.com/743385799",
            url: "https://vimeo.com/743385799",
          },
        ],
        tags: [
          "Swift",
          "UIKit",
          "SwiftUI",
          "Realm",
          "SceneKit",
          "Core Graphics",
          "AWS Amplify",
          "StoreKit",
          /*
          Honourable mentions:
          - XCTest
          */
        ],
        awsServices: [],
        gcpServices: [],
      },
    ],
  },
  {
    title: "iOS Developer",
    company: "Monash University",
    department: "Department of Human Centred Computing",
    duration: "Jun 2023 – Nov 2023",
    description:
      "I was the developer for the “Beesly” iOS app, built for a paper investigating education for the visually impaired. Working with the academic team, I led and was responsible for the development of the entire app and its feature set, including its real-time object detection, hand detection, speech recognition, speech synthesis, audio on-device recording and playback, data persistence, and the training of the custom machine learning model created for it.",
    projects: [
      {
        platform: "mobileAndTablet",
        title: "Beesly",
        description:
          "An iOS application for audibly recognising commands and providing text-to-speech feedback based on object recognition and hand detection using the device’s camera. Interacts with a 3D printed modular insect model, “Beesly”.",
        links: [
          {
            label: "GitHub",
            shownUrl: "github.com/andre-pham/lemonapp",
            url: "https://github.com/andre-pham/lemonapp",
          },
          {
            label: "Paper",
            shownUrl: "dl.acm.org/doi/10.1145/3706598.3713706",
            url: "https://dl.acm.org/doi/10.1145/3706598.3713706",
          },
        ],
        tags: [
          "Swift",
          "UIKit",
          "Vision",
          "AVFoundation",
          "Speech",
          "Create ML",
        ],
        awsServices: [],
        gcpServices: [],
      },
    ],
  },
]
