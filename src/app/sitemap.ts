import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://dbrl-digital.com/",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://dbrl-digital.com/politika-privatnosti/",
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
