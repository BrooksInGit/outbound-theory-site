import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://outboundtheory.io", changeFrequency: "monthly", priority: 1 },
    { url: "https://outboundtheory.io/pilot", changeFrequency: "monthly", priority: 0.8 },
  ];
}
