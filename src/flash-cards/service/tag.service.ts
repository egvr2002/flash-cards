import { tags } from '../data/tags'
import type { Tag } from '../interfaces/tag.interface'

export async function getAllTags(): Promise<Tag[]> {
  return [...tags]
}

export async function getTagBySlug(slug: Tag["slug"]): Promise<Tag | undefined> {
  return tags.find((t) => t.slug === slug)
}
