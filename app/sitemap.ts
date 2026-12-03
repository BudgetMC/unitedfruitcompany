import { MetadataRoute } from "next";
import getPosts from "../lib/cache";

const baseUrl = "https://www.unitedfruitcompany.com"

const categorySlugs = [
  'about',
  'articles',
  'biographies',
  'documents',
  'resources',
  'timeline'
]

const postRouteCategories = ['articles', 'biographies', 'documents', 'timeline']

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
    const routeCategory = post.categories.find((c) => postRouteCategories.includes(c))

    if (routeCategory) {
      items.push({
        url: `${baseUrl}/${routeCategory}/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: 'monthly',
        priority: 1
      })
    }
  }

  return items
}
