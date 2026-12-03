import { MetadataRoute } from "next";
import getPosts from "../lib/cache";
import { getPostPath } from "../lib/common";

const baseUrl = "https://www.unitedfruitcompany.com"

const categorySlugs = [
  'about',
  'articles',
  'biographies',
  'documents',
  'resources',
  'timeline'
]

export default async function generateSiteMaps(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts()

  const items: MetadataRoute.Sitemap = [{
    url: baseUrl,
    changeFrequency: 'monthly',
    priority: 1
  }]

  for (const catSlug of categorySlugs) {
    items.push({
      url: `${baseUrl}/${catSlug}`,
      changeFrequency: 'monthly',
      priority: 1
    })
  }

  for (const post of posts) {
    const path = getPostPath(post)

    if (path) {
      items.push({
        url: `${baseUrl}${path}`,
        lastModified: new Date(post.date),
        changeFrequency: 'monthly',
        priority: 1
      })
    }
  }

  return items
}
