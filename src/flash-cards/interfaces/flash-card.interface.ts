import type { Tag } from './tag.interface'

export interface FlashCard {
  id: string
  front: string
  back: string
  tags: Tag[]
}
