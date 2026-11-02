import type { MetadataRoute } from "next";
import { siteMeta } from "@/content/site";
import { blogArticles } from "@/content/blog";
import { caseStudies } from "@/content/caseStudies";
import { industries } from "@/content/industries";
import { regions } from "@/content/regions";
import { services } from "@/content/services";
import { intelligenceCombinations } from "@/content/intelligence";

const BASE_URL = siteMeta.url;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/services`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/regions`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/industries`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/market-selector`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/intelligence`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE_URL}/case-studies`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE_URL}/blog`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE_URL}/contact`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${BASE_URL}/services/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const regionRoutes: MetadataRoute.Sitemap = regions.map((region) => ({
    url: `${BASE_URL}/regions/${region.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const industryRoutes: MetadataRoute.Sitemap = industries.map((industry) => ({
    url: `${BASE_URL}/industries/${industry.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const intelligenceRoutes: MetadataRoute.Sitemap = intelligenceCombinations
    .filter((combo) => !combo.noindex)
    .map((combo) => ({
      url: `${BASE_URL}/intelligence/${combo.slug}`,
      changeFrequency: "monthly",
      priority: 0.6,
    }));

  const caseStudyRoutes: MetadataRoute.Sitemap = caseStudies.map((study) => ({
    url: `${BASE_URL}/case-studies/${study.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogArticles.map((article) => ({
    url: `${BASE_URL}/blog/${article.slug}`,
    lastModified: article.publishDate,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...regionRoutes,
    ...industryRoutes,
    ...intelligenceRoutes,
    ...caseStudyRoutes,
    ...blogRoutes,
  ];
}
