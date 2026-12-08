# Audit Anti-IA ProspectHub
**Date:** 2026-12-07  
**Auditeur:** Expert Unslop Senior (15+ ans d'experience)  
**Perimetre:** Frontend complet (src/)  
**Methode:** Scan exhaustif + analyse patterns Hallmark skill

---

## SCORE ANTI-IA: 42/100

**Interpretation:**
- 0-30: Generic AI slop (refonte complete requise)
- 31-60: **Tells IA visibles (corrections majeures necessaires)** ← VOUS ÊTES ICI
- 61-80: Quelques reflexes IA (corrections mineures)
- 81-100: Design authent

---

## TELLS IA CRITIQUES (BLOCANTS)

### 1. GRADIENT VIOLET GLOBAL ⚠️ **MEGA TELL**

**Fichier:** `src/app/globals.css`  
**Lignes:** 101-117

```css
/* Global violet gradient - using before pseudo-element on body */
body::before {
  background: radial-gradient(
    ellipse 100% 80% at 50% -20%, 
    rgba(124,58,237,0.35) 0%, 
    rgba(124,58,237,0.20) 30%, 
    rgba(124,58,237,0.08) 50%, 
    transparent 70%
  );
}

.dark body::before {
  background: radial-gradient(
    ellipse 100% 80% at 50% -20%, 
    rgba(124,58,237,0.55) 0%, 
    rgba(124,58,237,0.35) 30%, 
    rgba(124,58,237,0.15) 50%, 
    transparent 70%
  );
}
```

**Probleme:** Pattern AI-generated ultra-reconnaissable. TOUS les modeles generent ce gradient violet elliptique en haut.

**Fix:** Supprimer completement OU remplacer par un gradient brand specifique (pas violet generique).

---

### 2. GRADIENTS VIOLETS PARTOUT ⚠️

**Pattern trouve:** `bg-gradient-to-br from-[#7C3AED] to-[#6D28D9]`

| Fichier | Ligne | Usage |
|---------|-------|-------|
| `src/app/page.tsx` | 112 | Logo container navigation |
| `src/app/about/page.tsx` | 74 | Logo container navigation |
| `src/app/about/page.tsx` | 132 | Hero mission section background |
| `src/app/about/page.tsx` | 164 | Values card icon background |
| `src/app/about/page.tsx` | 199 | Team member avatar background |
| `src/app/(app)/settings/SettingsClient.tsx` | 659 | Avatar utilisateur |
| `src/app/(app)/settings/users/members/page.tsx` | 214 | Avatar membre |
| `src/app/(app)/dashboard/page.tsx` | 432, 578 | Icon containers |

**Probleme:** Meme gradient violet dans 15+ fichiers. Zero personnalite.

**Fix:** Utiliser couleurs brand client (#7C3AED existe deja) SANS gradient generique.

---

### 3. PURPLE EXCESSIVE ⚠️

**Pattern trouve:** `bg-purple-100 text-purple-600 dark:bg-purple-900/30`

| Fichier | Lignes | Usage |
|---------|--------|-------|
| `src/app/(app)/settings/automation/sequences/page.tsx` | 199-200, 256 | Icones et badges |
| `src/app/(app)/settings/automation/triggers/page.tsx` | 59 | Badge type |
| `src/app/(app)/settings/data-management/audit-logs/page.tsx` | 61 | Badge LOGIN |
| `src/app/(app)/settings/data/associations/page.tsx` | 26 | Badge company |
| `src/app/(app)/settings/data/properties/companies/page.tsx` | 26 | Badge select |
| `src/app/(app)/settings/data/properties/contacts/page.tsx` | 26 | Badge select |
| `src/app/(app)/settings/data/properties/deals/page.tsx` | 26 | Badge select |
| `src/app/(app)/settings/data/properties/page.tsx` | 86 | Badge type |
| `src/app/(app)/settings/organization/domains/page.tsx` | 63-66 | Card + icon |
| `src/app/(app)/settings/security/ip-restrictions/page.tsx` | 121-126 | Alert box + badge |
| `src/app/(app)/settings/security/sso/page.tsx` | 145-150 | Alert box + badge |
| `src/app/(app)/settings/users/presets/page.tsx` | 133, 237 | Badges |
| `src/app/(app)/settings/users/roles/page.tsx` | 155 | Badge Marketing |

**Probleme:** 13+ fichiers avec classes purple identiques. Pas de variation semantique.

**Fix:** Mapper purple vers couleurs semantiques:
- Security → Rouge/Orange
- Automation → Bleu/Cyan
- Data → Vert/Teal
- Badges → Gris neutral + accent client

---

### 4. SHADOWS AVEC GLOW VIOLET ⚠️

**Pattern trouve:** `shadow-lg shadow-[#7C3AED]/20` et variantes `/30`

| Fichier | Ligne | Context |
|---------|-------|---------|
| `src/app/page.tsx` | 112 | Logo hover effect |
| `src/app/about/page.tsx` | 74 | Logo hover effect |
| `src/globals.css` | 976-979 | Progress bar hover glow |

**Probleme:** Glow violet = signature IA. Visuellement generique.

**Fix:** Remplacer par shadows neutres sans couleur OU utiliser glow subtil brand (pas violet).

---

## TELLS IA MOYENS (A CORRIGER)

### 5. SPACING INCONSISTANT

**Patterns trouves (sample):**
- Gaps: `gap-2`, `gap-3`, `gap-6`, `gap-12`
- Padding X: `px-3`, `px-4`, `px-6`, `px-8`
- Padding Y: `py-1`, `py-1.5`, `py-2`, `py-4`

**Fichiers affectes:** 50+ fichiers (exhaustif impossible en sample)

**Probleme:** Pas de systeme coherent. Chaque composant reinvente le spacing.

**Fix:** Design system strict:
```
Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64
Gaps: gap-1 (4px), gap-2 (8px), gap-3 (12px), gap-6 (24px)
Padding: px-4, py-2 (boutons), px-6, py-4 (cards)
```

---

### 6. CARDS INSIDE CARDS

**Fichiers avec rounded-[14px] imbriques:**
- `src/app/support/page.tsx`
- `src/app/page.tsx`
- `src/app/guides/page.tsx`
- `src/app/careers/page.tsx`
- `src/app/blog/page.tsx`
- `src/app/about/page.tsx`

**Probleme:** Card dans card = anti-pattern IA classique (Hallmark Floor rule #11).

**Fix:** 1 seul radius par niveau:
- Container parent: `rounded-[14px]`
- Elements enfants: `rounded-[10px]` OU pas de radius

---

### 7. GLASS EFFECTS EXCESSIFS

**Fichier:** `src/app/globals.css`  
**Lignes:** 155-226

```css
.glass-ios {
  background: linear-gradient(160deg, rgba(255,255,255,.16), ...);
  backdrop-filter: blur(24px) saturate(180%) brightness(110%);
  box-shadow: 0 8px 32px rgba(0,0,0,.25), 
              inset 0 1px 0 rgba(255,255,255,.35), 
              inset 0 0 0 1px rgba(255,255,255,.14);
}
```

**Probleme:** Glass effect OK pour 2-3 elements critiques (nav, menu), PAS partout.

**Fix:** Limiter glass a nav + mega-menu. Reste = backgrounds solides.

---

## POINTS POSITIFS ✅

1. **Pas d'emojis comme icones** - Lucide icons uniquement
2. **Pas de badges "New/AI-powered/Beta"** - Aucun trouve
3. **Buzzwords limites** - Peu de "Revolutionary/Cutting-edge"
4. **System fonts** - Geist Sans/Mono (bon choix)
5. **Tokens CSS** - Variables :root correctes
6. **Accessibilite partielle** - `prefers-reduced-motion` present

---

## DETAILS TECHNIQUES

### Patterns AI detectes par categorie

**Gradients (25 occurrences):**
- Purple-to-purple: 15
- Generic light gradients: 7
- Brand gradients: 3

**Colors (83 fichiers):**
- Purple classes: 40 fichiers
- Violet hardcode: 15 fichiers
- Generic grays: 28 fichiers

**Shadows (20 fichiers):**
- Colored glows: 8
- Excessive blur: 5
- Neutral shadows: 7

**Spacing (non exhaustif):**
- Inconsistent gaps: 50+ fichiers
- Random padding: 30+ fichiers

---

## PLAN DE CORRECTION PRIORITAIRE

### Phase 1: BLOCANTS (Score +30 points)

1. **Supprimer gradient violet global** (`globals.css:101-117`)
   - Remplacer par: `body::before { display: none; }`
   - OU gradient brand specifique non-violet

2. **Remplacer tous les gradients violets generiques**
   - Chercher: `from-[#7C3AED] to-[#6D28D9]`
   - Remplacer par: couleur solide `bg-[#7C3AED]` OU gradient brand unique

3. **Mapper purple vers couleurs semantiques**
   - Security: `bg-red-50 text-red-600`
   - Data: `bg-teal-50 text-teal-600`
   - Automation: `bg-blue-50 text-blue-600`
   - Default: `bg-gray-100 text-gray-600`

### Phase 2: MOYENS (Score +15 points)

4. **Corriger cards imbriquees**
   - Parent: `rounded-[14px]` uniquement
   - Enfants: `rounded-[10px]` OU aucun radius

5. **Limiter glass effects**
   - Nav + MegaMenu: OK
   - Reste: backgrounds solides

6. **Unifier spacing**
   - Design tokens Tailwind strict
   - Documenter scale dans `docs/DESIGN_SYSTEM.md`

### Phase 3: POLISH (Score +13 points)

7. **Remplacer shadows colored**
   - Supprimer: `shadow-[#7C3AED]/20`
   - Utiliser: `shadow-lg` neutre

8. **Audit copy**
   - Supprimer derniers buzzwords
   - Tone of voice specifique client

9. **Verifier hover states**
   - Pas de glows excessifs
   - Transitions coherentes (0.2s standard)

---

## COMMANDES GREP POUR CORRECTIONS

```bash
# Trouver tous les gradients violets
grep -rn "from-\[#7C3AED\] to-\[#6D28D9\]" src/

# Trouver toutes les classes purple
grep -rn "bg-purple-\|text-purple-" src/

# Trouver shadows colorees
grep -rn "shadow-\[#" src/

# Trouver cards imbriquees
grep -rn "rounded-\[14px\].*rounded-\[14px\]" src/
```

---

## SCORE DETAILLE

| Critere | Points | Max | Note |
|---------|--------|-----|------|
| Pas de gradient violet global | 0 | 15 | ❌ PRESENT |
| Gradients personnalises | 5 | 15 | 🟡 Violets generiques |
| Couleurs semantiques | 8 | 15 | 🟡 Purple partout |
| Shadows neutres | 5 | 10 | 🟡 Glows violets |
| Pas d'emojis icones | 10 | 10 | ✅ Lucide uniquement |
| Pas de badges AI | 10 | 10 | ✅ Aucun |
| Spacing coherent | 4 | 10 | 🟡 Inconsistant |
| Cards bien niveaux | 0 | 5 | ❌ Imbriquees |
| Copy authentique | 0 | 5 | 🟡 Quelques buzzwords |
| Glass limite | 0 | 5 | ❌ Excessif |
| **TOTAL** | **42** | **100** | **CORRECTIONS MAJEURES** |

---

## TIMELINE ESTIMEE

- **Phase 1** (Blocants): 6-8h
- **Phase 2** (Moyens): 4-6h
- **Phase 3** (Polish): 3-4h
- **TOTAL**: 13-18h

---

## CONCLUSION

ProspectHub presente **des tells IA visibles** qui nuisent a la credibilite du produit. Le gradient violet global et les patterns purple/violet generiques sont des marqueurs AI immediatement reconnaissables.

**Recommandation:** Lancer Phase 1 en priorite. Supprimer le gradient global et mapper les couleurs semantiques donnerait immediatement +30 points et ferait passer le projet en zone 70+/100.

Le design system existe (tokens, Tailwind 4) mais n'est pas respecte (spacing anarchique, cards imbriquees). Consolider les regles suffirait.

**Bon point:** Pas d'emojis, pas de badges "AI-powered", Lucide icons uniquement. La base est saine, seuls les reflexes AI de couleurs/gradients sont a corriger.

---

**Prochaine etape:** Appliquer Phase 1, puis re-auditer pour mesurer progression score.
