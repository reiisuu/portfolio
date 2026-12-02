import { buildMlsaUrl } from "@/lib/mlsaUrl";

const AMBASSADOR_ID = "656702";

export const resourceCategories = [
  {
    name: "Student Credits & Tools",
    resources: [
      {
        title: "Azure for Students ($100 Free Credits)",
        tag: "No Credit Card Required",
        url: "https://azure.microsoft.com/free/students/",
        description:
          "Get $100 in Azure cloud credits and free developer services using your university email.",
        cta: "Claim Credits",
      },
    ],
  },
  {
    name: "Cloud & DevOps",
    resources: [
      {
        title: "Microsoft Azure Fundamentals (AZ-900 Prep)",
        tag: "Certification Prep",
        url: "https://learn.microsoft.com/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/",
        description:
          "Understand cloud architecture, compute, networking, and pricing models from scratch.",
        cta: "Start Path",
      },
      {
        title: "GitHub & DevOps Foundations",
        tag: "Hands-On Labs",
        url: "https://learn.microsoft.com/training/paths/github-foundations/",
        description:
          "Master Git workflows, pull requests, GitHub Actions CI/CD, and repository security.",
        cta: "Start Path",
      },
    ],
  },
  {
    name: "Cybersecurity & AI",
    resources: [
      {
        title: "Microsoft Cybersecurity Architect & Fundamentals",
        tag: "Security Path",
        url: "https://learn.microsoft.com/training/paths/describe-basic-concepts-of-cybersecurity/",
        description:
          "Build core defensive security, identity, and compliance knowledge with interactive modules.",
        cta: "Start Path",
      },
      {
        title: "Generative AI & Copilot Fundamentals",
        tag: "AI Engineering",
        url: "https://learn.microsoft.com/training/paths/get-started-with-artificial-intelligence-on-azure/",
        description:
          "Learn how large language models, prompt engineering, and AI services work in production.",
        cta: "Start Path",
      },
    ],
  },
].map((category) => ({
  ...category,
  resources: category.resources.map((resource) => ({
    ...resource,
    href: buildMlsaUrl(resource.url, AMBASSADOR_ID),
  })),
}));
