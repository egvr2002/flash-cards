import { flashCards } from '../data/flash-cards'
import type { FlashCard } from '../interfaces/flash-card.interface'
import { mapToDomainFlashCard } from '../mappers/flash-card.mapper'

export async function getAllFlashCards(): Promise<FlashCard[]> {
  return flashCards.map(mapToDomainFlashCard)
}
