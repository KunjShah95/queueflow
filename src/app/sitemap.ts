import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://queueflow.ai"

  return [
    { url: baseUrl, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/auth/login`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${baseUrl}/auth/signup`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/auth/create-account`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${baseUrl}/auth/portal`, changeFrequency: "monthly", priority: 0.2 },
  ]
}
