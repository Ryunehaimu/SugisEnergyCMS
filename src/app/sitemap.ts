import type { MetadataRoute } from "next";

const BASE_URL = "https://sugihenergy.co";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/assets", "/board", "/foreword", "/investor"];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
