import type { FlashCard as DomainFlashCard } from '../interfaces/flash-card.interface'
import { tagsBySlug } from '../data/tags'
import { flashCards } from '../data/flash-cards'

type RawFlashCard = (typeof flashCards)[number]

export function mapToDomainFlashCard(
  rawFlashCard: RawFlashCard,
): DomainFlashCard {
  return {
    id: rawFlashCard.id,
    front: rawFlashCard.front,
    back: rawFlashCard.back,
    tags: rawFlashCard.tags.map((slug) => tagsBySlug[slug]),
  }
}
