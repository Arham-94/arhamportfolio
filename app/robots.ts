import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://arhamdev.vercel.app/sitemap.xml",
    host: "https://arhamdev.vercel.app",
  };
}
