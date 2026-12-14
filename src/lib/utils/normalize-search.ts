/**
 * Normalise une chaine pour la recherche
 * - Lowercase
 * - Suppression des accents (NFD + regex)
 */
export function normalizeSearchText(str: string): string {
 return str
  .toLowerCase()
  .normalize('NFD')
  .replace(/[̀-ͯ]/g, '')
}
