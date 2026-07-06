import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/staff/", "/customer/", "/onboarding/", "/api/"],
      },
    ],
    sitemap: "https://queueflow.ai/sitemap.xml",
  }
}
