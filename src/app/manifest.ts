import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "QueueFlow AI",
    short_name: "QueueFlow",
    description: "Queue intelligence that respects your time",
    start_url: "/",
    display: "standalone",
    background_color: "#faf9f7",
    theme_color: "#0b1b34",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  }
}
