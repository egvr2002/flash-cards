import type { Tag } from '../interfaces/tag.interface'

export const tags = [
  { slug: 'react', label: 'React' },
  { slug: 'jsx', label: 'JSX' },
  { slug: 'hooks', label: 'Hooks' },
  { slug: 'event-handlers', label: 'Event Handlers' },
] as const satisfies readonly Tag[]

export type TagSlug = (typeof tags)[number]['slug']

export const tagsBySlug = tags.reduce(
  (acc, tag) => {
    acc[tag.slug] = tag
    return acc
  },
  {} as Record<TagSlug, Tag>,
)
