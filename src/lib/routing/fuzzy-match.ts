/**
 * Fuzzy matching pour Smart 404
 * Utilise la distance de Levenshtein pour corriger les typos dans les URLs
 */

import {
  ALL_VALID_ROUTES,
  normalizePathname,
  isDynamicRoute,
} from './routes'

/**
 * Calcule la distance de Levenshtein entre deux chaines
 * Retourne le nombre minimum d'operations (insertion, suppression, substitution)
 * necessaires pour transformer str1 en str2
 */
export function levenshteinDistance(str1: string, str2: string): number {
  const m = str1.length
  const n = str2.length

  // Cas de base
  if (m === 0) return n
  if (n === 0) return m

  // Matrice de distances
  const matrix: number[][] = Array(n + 1)
    .fill(null)
    .map(() => Array(m + 1).fill(null))

  // Initialisation premiere ligne et colonne
  for (let i = 0; i <= m; i++) {
    matrix[0][i] = i
  }
  for (let j = 0; j <= n; j++) {
    matrix[j][0] = j
  }

  // Remplissage de la matrice
  for (let j = 1; j <= n; j++) {
    for (let i = 1; i <= m; i++) {
      const cost = str1[i - 1] === str2[j - 1] ? 0 : 1
      matrix[j][i] = Math.min(
        matrix[j][i - 1] + 1,      // Suppression
        matrix[j - 1][i] + 1,      // Insertion
        matrix[j - 1][i - 1] + cost // Substitution
      )
    }
  }

  return matrix[n][m]
}

/**
 * Calcule le score de similarite entre deux chaines (0 a 1)
 * 1 = identique, 0 = totalement different
 */
export function getSimilarity(str1: string, str2: string): number {
  const s1 = str1.toLowerCase()
  const s2 = str2.toLowerCase()

  if (s1 === s2) return 1

  const maxLength = Math.max(s1.length, s2.length)
  if (maxLength === 0) return 1

  const distance = levenshteinDistance(s1, s2)
  return (maxLength - distance) / maxLength
}

export interface MatchResult {
  route: string
  score: number
}

/**
 * Trouve la meilleure route correspondante pour un pathname donne
 * @param pathname - Le pathname a matcher
 * @param threshold - Score minimum pour considerer un match (default 0.65 = 65%)
 * @returns La meilleure route trouvee avec son score, ou null si aucun match
 */
export function findBestMatch(
  pathname: string,
  threshold: number = 0.65
): MatchResult | null {
  const normalized = normalizePathname(pathname)

  // Ne pas matcher les routes dynamiques
  if (isDynamicRoute(normalized)) {
    return null
  }

  // Extraire le premier segment pour optimiser la recherche
  const segments = normalized.split('/').filter(Boolean)
  const firstSegment = segments.length > 0 ? '/' + segments[0] : '/'

  let bestMatch: MatchResult | null = null

  for (const route of ALL_VALID_ROUTES) {
    // Ne pas matcher une route vers elle-meme
    if (route === normalized) {
      continue
    }

    // Comparer le premier segment pour les routes multi-segments
    // Cela evite de matcher /compagnie vers /pricing par exemple
    const routeFirstSegment = '/' + (route.split('/').filter(Boolean)[0] || '')

    // Calculer la similarite sur le premier segment
    const firstSegmentScore = getSimilarity(firstSegment, routeFirstSegment)

    // Si le premier segment n'est pas assez similaire, skip
    if (firstSegmentScore < threshold) {
      continue
    }

    // Pour les routes simples (1 segment), comparer directement
    // Pour les routes multi-segments, comparer aussi les sous-segments
    let score: number

    if (segments.length === 1 || route.split('/').filter(Boolean).length === 1) {
      score = getSimilarity(normalized, route)
    } else {
      // Pour les chemins plus profonds, donner plus de poids au premier segment
      const fullScore = getSimilarity(normalized, route)
      score = firstSegmentScore * 0.6 + fullScore * 0.4
    }

    if (score >= threshold && (!bestMatch || score > bestMatch.score)) {
      bestMatch = { route, score }
    }
  }

  return bestMatch
}

/**
 * Verifie si un pathname devrait etre redirige et retourne l'URL cible
 * @returns L'URL de redirection ou null si pas de redirection necessaire
 */
export function getRedirectUrl(pathname: string): string | null {
  const normalized = normalizePathname(pathname)

  // Les routes dynamiques ne sont pas redirigees
  if (isDynamicRoute(normalized)) {
    return null
  }

  const match = findBestMatch(normalized)

  if (match && match.route !== normalized) {
    return match.route
  }

  return null
}
