# Audit Impeccable - ProspectHub

**Date:** 2026-12-07  
**Auditeur:** Design Director Senior  
**Scope:** Landing pages, app pages, composants UI  
**Reference:** `.claude/skills/impeccable` v4.13.1

---

## Score Global: 42/100

**Verdict:** ÉCHEC - Refonte majeure requise

Le produit souffre de **tells IA systématiques**, d'un **manque critique de POV design**, et d'**incohérences massives** dans le design system. L'implémentation actuelle ne peut pas être polie - elle doit être **repensée depuis la direction**.

---

## Problèmes Critiques (P0 - Blockers)

### 1. SECTION NUMBERS (BAN ABSOLU - craft-floor.md)

**Violation:** Numéros de section décoratifs partout

**Fichier:** `src/app/page.tsx`

| Ligne | Code | Problème |
|-------|------|----------|
| 312-314 | `<div className="...">1</div>` | Cercle numéroté "1" - Fraîcheur |
| 329-331 | `<div className="...">2</div>` | Cercle numéroté "2" - Transparence |
| 346-348 | `<div className="...">3</div>` | Cercle numéroté "3" - Simplicité |
| 379-381 | `<div className="...">1</div>` | Cercle numéroté "1" - Recherchez |
| 394-396 | `<div className="...">2</div>` | Cercle numéroté "2" - Révélez |
| 408-410 | `<div className="...">3</div>` | Cercle numéroté "3" - Contactez |

**Craft-floor.md dit explicitement:**
> "Section numbers (01 / 02 / 03) unless the sequence itself carries information the reader needs. [...] This one is a ban, not a default."

**Fix:** SUPPRIMER tous les numéros. La séquence est déjà évidente par la lecture verticale.

---

### 2. KICKER/EYEBROW AU-DESSUS DES TITRES (BAN ABSOLU)

**Violation:** Badge décoratif au-dessus du H1

**Fichiers:**
- `src/app/page.tsx` ligne 150-153
- `src/app/about/page.tsx` ligne 140-143  
- `src/app/ai/page.tsx` ligne 140-143

```tsx
// ❌ INTERDIT - craft-floor.md
<div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6...">
  <Zap className="w-4 h-4" />
  Version Beta - Accès anticipé
</div>

<h1 className="text-[48px]...">
  Des leads à jour.
</h1>
```

**Craft-floor.md dit:**
> "A kicker or eyebrow above a heading. This one is a ban, not a default: no brief earns it back. The heading carries its own weight; delete the label and let the heading speak."

**Fix:** SUPPRIMER le badge. Le H1 doit porter seul.

---

### 3. SAME-SIZE CARDS (TELL IA CLASSIQUE)

**Violation:** Grilles de cartes identiques icon+titre+description comme structure de page

**Occurrences:**

| Fichier | Lignes | Pattern | Nombre |
|---------|--------|---------|--------|
| `src/app/page.tsx` | 437-457 | Features grid | 6 cartes |
| `src/app/page.tsx` | 539-559 | Early access | 3 cartes |
| `src/app/page.tsx` | 269-294 | Problèmes | 3 cartes |
| `src/app/about/page.tsx` | 158-177 | Values | 4 cartes |
| `src/app/ai/page.tsx` | 169-190 | AI Features | 4 cartes |

**Craft-floor.md dit:**
> "Same-size cards of icon plus heading plus text as the page structure. Cards are the lazy container; nested cards are always wrong."

**Code type:**
```tsx
// ❌ PATTERN IA - Répété 20+ fois
<div className="p-6 bg-card border border-border rounded-[14px]">
  <div className="w-12 h-12 mb-4 rounded-[10px] bg-muted flex items-center justify-center">
    <IconComponent className="w-6 h-6 text-[#17191F]" />
  </div>
  <h3 className="text-lg font-semibold text-foreground mb-2">
    {feature.title}
  </h3>
  <p className="text-muted-foreground leading-relaxed">
    {feature.description}
  </p>
</div>
```

**Fix:** Varier les layouts. Certaines features méritent un traitement visuel dominant. D'autres peuvent être en liste. Pas de grille uniforme.

---

### 4. MASCOT DÉCORATIF (REMPLISSAGE)

**Violation:** Composant mascot utilisé comme "sparkline" - remplissage visuel sans fonction

**Fichiers:**
- `src/app/about/page.tsx` ligne 123
- `src/app/ai/page.tsx` ligne 135

```tsx
// ❌ Décoration sans fonction
<div className="hidden md:block flex-shrink-0">
  <Mascot type="about" size="2xl" animate={false} />
</div>
```

**Craft-floor.md dit:**
> "Sparklines, progress rings, and soft-shadowed rounded rectangles standing in for content."

**Fix:** Si le mascot n'apporte pas d'information, le supprimer. Si il doit rester, lui donner une fonction (état, feedback, navigation).

---

### 5. INCOHÉRENCES DESIGN SYSTEM MASSIVES

**Source:** `VERIFY_UI_CONSISTENCY.md` (déjà documenté)

**11 pages avec violations:**

| Type d'erreur | Occurrences | Pages affectées |
|---------------|-------------|-----------------|
| `rounded-lg` → `rounded-[10px]` | ~25 | 11 pages |
| `text-gray-*` → `text-[#xxx]` | ~40 | 11 pages |
| `bg-gray-100/800` → `bg-[#xxx]` | ~8 | 3 pages |

**Pages critiques:**
- `security/2fa/page.tsx` - 2 violations
- `security/sso/page.tsx` - 5 violations
- `security/ip-restrictions/page.tsx` - 3 violations
- `integrations/email/page.tsx` - 6 violations
- `organization/tracking/page.tsx` - 12 violations

**Impact:** Le design system n'est pas appliqué. Chaque page ressemble à un composant différent assemblé par des personnes différentes.

**Fix:** Correction systématique via script find/replace + vérification manuelle.

---

### 6. ACCENTS FRANÇAIS MANQUANTS (CRITIQUE UX)

**Source:** `VERIFY_TEXTES_FR.md` (déjà documenté)

**180+ occurrences d'accents manquants** dans 15 fichiers.

**Exemples critiques:**

| Fichier | Lignes | Texte incorrect | Texte correct |
|---------|--------|-----------------|---------------|
| `SettingsClient.tsx` | 102, 181, 191 | "Preferences", "Securite", "Equipe" | "Préférences", "Sécurité", "Équipe" |
| `account/profile/page.tsx` | 206, 214 | "Prenom" | "Prénom" |
| `account/notifications/page.tsx` | 43, 55 | "Resume", "taches" | "Résumé", "tâches" |
| `organization/general/page.tsx` | 10, 32 | "Sante", "Aout" | "Santé", "Août" |

**Impact:** Le produit paraît **non professionnel** et **bâclé**. Impossible à vendre à des entreprises françaises dans cet état.

**Fix:** Remplacement systématique de tous les caractères accentués.

---

## Tells IA Détectés

### Pattern 1: Hero Template Générique

**Fichiers:** Toutes les landing pages (page.tsx, about, ai, careers, etc.)

**Structure répétée:**
```tsx
// Template SaaS générique visible partout
1. Badge coloré avec icône
2. H1 avec "span coloré" pour 2e ligne
3. P description
4. 2 boutons CTA (primaire + secondaire)
5. 3 trust badges avec icônes
```

**Exemple ligne 148-208 (page.tsx):**
- Badge "Version Beta" (ligne 150)
- H1 split violet (ligne 155-159)
- Description (ligne 161)
- 2 CTA (ligne 189-203)
- Trust items (ligne 168-187)

**Diagnostic:** Template copié-collé sans réflexion sur la spécificité du message.

---

### Pattern 2: Gradient Décoratif Répétitif

**Occurrences:**
- Logo container: `from-[#7C3AED] to-[#6D28D9]` (8 fois)
- CTA sections: même gradient (3 fois)
- Mission card (about): même gradient
- Badges: `bg-[#7C3AED]/10` (15 fois)

**Craft-floor.md dit:**
> "Gradient text. Emphasis comes from weight or size."  
> "Glass and blur as decoration rather than as a specific effect."

**Diagnostic:** Le violet est utilisé partout sans hiérarchie. Aucun élément ne se distingue.

---

### Pattern 3: Empty States Génériques

**Fichier:** `src/app/(app)/dashboard/page.tsx`

Lignes 346-353, 456-466, 500-502, 559-564

```tsx
// ❌ Pattern répété 4 fois - generic empty state
<div className="text-center py-12 bg-muted rounded-[10px]">
  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-card flex items-center justify-center">
    <svg>...</svg>
  </div>
  <p className="text-sm text-muted-foreground">Aucune {item}</p>
</div>
```

**Diagnostic:** Même template pour leads, tasks, pipeline, activities. Aucune personnalité.

---

### Pattern 4: Trust Badges Interchangeables

**Fichier:** `src/app/page.tsx` lignes 212-255

4 badges identiques:
1. RGPD Compliant
2. Hébergé en France
3. 99.9% Uptime
4. Support Français

**Problème:** 
- Claims non vérifiables ("99.9% Uptime" - basé sur quoi?)
- Icônes génériques (Shield, Server, Clock, Headphones)
- Peut être sur n'importe quel SaaS français

**Craft-floor.md principe:**
> "Copy: the product's own language. Controls name their action; errors name the problem and the recovery."

**Fix:** Remplacer par des **preuves vérifiables** ou supprimer.

---

## Manque de Point of View (POV) Design

### 1. Identité Visuelle Générique

**Problème:** ProspectHub ressemble à tous les CRM SaaS français.

**Palette:**
- Primary: `#7C3AED` (violet standard)
- Success: `#147A3A` (vert standard)
- Error: `#B42318` (rouge standard)

**Comparaison:** HubSpot (#FF7A59), Pipedrive (#34495E), Monday (#FF3D57) ont des couleurs **reconnaissables**.

**Diagnostic:** Pas de direction. La palette vient d'un template, pas d'une réflexion brand.

---

### 2. Typographie Sans Caractère

**Fonts utilisées:**
- `geistSans` (src/app/layout.tsx ligne 9)
- `geistMono` (src/app/layout.tsx ligne 14)

**Craft-floor.md dit:**
> "A system display face (Impact, Arial Black, the platform sans) as the display voice of an own-world page. Source and self-host a face whose character matches the approved lettering"

**Problème:** Geist est **neutre**. Aucune personnalité. Peut être sur un blog, un dashboard, une doc.

**Fix:** Choisir une fonte display qui porte le message "données vérifiées" / "fiabilité" / "clarté".

---

### 3. Iconographie Incohérente

**Icônes utilisées:**
- Lucide React (Users, Database, Shield, etc.) - 90% des cas
- SVG inline custom - 10%
- Emojis dans mascots - quelques cas

**Craft-floor.md dit:**
> "Unicode glyphs or emoji standing in for an icon system. Icons are drawn, from a real library or authored SVG, in one consistent stroke and weight."

**Diagnostic:** Mélange de sources. Pas de système unifié.

---

### 4. Motion Sans Intention

**Transitions trouvées:**
- `transition-all duration-200` (50+ occurrences)
- `transition-colors` (20+ occurrences)
- `hover:-translate-y-1` (30+ occurrences)

**Craft-floor.md dit:**
> "Motion: one authored moment, not scattered effects and not one identical entrance on every section."

**Diagnostic:** Hover effects identiques partout. Aucun mouvement ne signifie rien.

---

## Direction Design Proposée

### 1. Abandonner le Template SaaS Générique

**Principe:** ProspectHub n'est pas "un CRM de plus". C'est **la seule source de leads français vérifiés**.

**Direction:**
- **Mode: Operate** (craft-floor.md) - L'outil de travail quotidien des commerciaux
- **Priorité: Scanabilité, cohérence, attentes natives**
- **Brand: Précision, fiabilité, clarté**

**Référence visuelle:**
- Linear (précision, clarté)
- Stripe Dashboard (data-first, pas de décoration)
- Apple Health (information dense mais lisible)

---

### 2. Palette Unifiée (Direction: Données Vérifiées)

**Remplacer:**
```
❌ Violet standard: #7C3AED
❌ Vert standard: #147A3A  
❌ Rouge standard: #B42318
```

**Par une palette "Verification" (exemple):**
```
✅ Primary (Vérifié): #0066FF (bleu confiance, moins saturé)
✅ Success (Fresh): #00AA55 (vert clair, "données fraîches")
✅ Warning (Stale): #FF8800 (orange, "données périmées")
✅ Error (Invalid): #DD0000 (rouge vif, "invalide")
✅ Neutral: #17191F (noir actuel, OK)
```

**Justification:**
- Bleu = confiance, vérification (standards banking, healthcare)
- Pas de violet "tech startup" générique
- Codes couleur fonctionnels: fresh/stale/invalid

---

### 3. Typographie (Direction: Précision)

**Display (titres):**
- **Inter Display** (géométrique, précis, tech sans être froid)
- OU **Space Grotesk** (caractère, moderne, scannable)

**Body:**
- Garder **Geist Sans** (excellent pour data-dense UIs)

**Mono:**
- **JetBrains Mono** pour données techniques (SIRET, emails, phones)

**Hiérarchie:**
```
H1: 48px / -0.02em tracking / 700 weight
H2: 36px / -0.01em / 700
H3: 24px / 0 / 600
Body: 16px / 0 / 400
Small: 14px / 0 / 400
```

---

### 4. Layout Varié (Abandonner les Grilles)

**Remplacer:**
```tsx
// ❌ Grille uniforme 6 cartes
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
  {features.map(...)}
</div>
```

**Par des layouts intentionnels:**

**Hero Feature (lead verification):**
- Full width, 2 colonnes
- Gauche: texte + CTA
- Droite: screenshot outil vérification OU data viz live

**Secondary Features:**
- Liste verticale avec icône à gauche (pas de cards)
- OU layout asymétrique 2:1

**Minor Features:**
- Tableau comparatif (CRM traditionnel vs ProspectHub)
- PAS de grille de cartes

---

### 5. Motion Intentionnel

**Principe:** Motion = feedback d'état, pas décoration

**Abandonner:**
```tsx
// ❌ Hover generic
hover:-translate-y-1 transition-all duration-200
```

**Remplacer par:**

**Verification badge (data freshness):**
```tsx
// ✅ Pulse on fresh data
<div className="animate-pulse" data-fresh="true">
  <CheckCircle />
  Vérifié il y a 2h
</div>
```

**Data reveal (unlock contact):**
```tsx
// ✅ Blur-to-sharp on click
<div className="transition-[filter] duration-500 blur-md hover:blur-none">
  contact@company.fr
</div>
```

**Pipeline drag:**
```tsx
// ✅ Physics-based drag (use Framer Motion)
<motion.div
  drag="x"
  dragConstraints={...}
  dragElastic={0.1}
>
```

---

## Palette/Typo/Motion Unifiées

### Système de Design Proposé

#### Couleurs

```ts
// src/lib/design-system/colors.ts
export const colors = {
  // States (data verification)
  verified: {
    50: '#E6F2FF',
    500: '#0066FF',  // Primary
    900: '#003D99',
  },
  fresh: {
    50: '#E5F9ED',
    500: '#00AA55',  // Data < 7 days
    900: '#006633',
  },
  stale: {
    50: '#FFF4E5',
    500: '#FF8800',  // Data > 30 days
    900: '#CC6600',
  },
  invalid: {
    50: '#FFE5E5',
    500: '#DD0000',  // Data invalid
    900: '#990000',
  },
  
  // Neutrals (keep current)
  dark: {
    50: '#F5F7F9',
    500: '#6B7280',
    900: '#17191F',
  },
}
```

#### Tokens

```ts
// src/lib/design-system/tokens.ts
export const tokens = {
  radius: {
    button: '10px',      // Keep
    card: '14px',        // Keep
    input: '10px',       // Keep
  },
  
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },
  
  typography: {
    display: {
      font: 'Inter Display, system-ui',
      size: '48px',
      weight: 700,
      tracking: '-0.02em',
      leading: 1.1,
    },
    body: {
      font: 'Geist Sans, system-ui',
      size: '16px',
      weight: 400,
      tracking: '0',
      leading: 1.5,
    },
    mono: {
      font: 'JetBrains Mono, monospace',
      size: '14px',
      weight: 400,
    },
  },
  
  motion: {
    // Physics-based easing
    easeOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
    easeIn: 'cubic-bezier(0.7, 0, 0.84, 0)',
    
    // Durations (intentional, pas generic)
    instant: '100ms',
    fast: '200ms',
    normal: '300ms',
    slow: '500ms',
  },
}
```

---

## Actions Immédiates (Prochaines Étapes)

### Phase 1: Nettoyage (1-2 jours)

**P0 - Violations craft-floor.md:**
1. ✅ Supprimer TOUS les numéros de section (1, 2, 3)
2. ✅ Supprimer TOUS les kickers/eyebrows au-dessus des H1
3. ✅ Corriger les 180+ accents manquants (script find/replace)
4. ✅ Unifier rounded-lg → rounded-[10px] (25 occurrences)
5. ✅ Unifier text-gray-* → couleurs exactes (40 occurrences)

### Phase 2: Direction (3-5 jours)

**P1 - POV Design:**
1. ⚠️ Choisir palette "Verification" (bleu confiance)
2. ⚠️ Choisir fonte display (Inter Display OU Space Grotesk)
3. ⚠️ Créer DESIGN.md avec direction claire
4. ⚠️ Designer 3 composants signature (verification badge, data card, trust proof)

### Phase 3: Refonte Layouts (1 semaine)

**P2 - Abandonner templates:**
1. 🔄 Redesigner landing hero (pas de badge, pas de grille)
2. 🔄 Remplacer grilles features par layouts intentionnels
3. 🔄 Revoir dashboard empty states (personnalité)
4. 🔄 Trust badges → preuves vérifiables OU suppression

### Phase 4: Cohérence (3-5 jours)

**P3 - Design system:**
1. 📋 Documenter tous les tokens dans `/src/lib/design-system/`
2. 📋 Créer composants de base (Button, Card, Badge) avec variants
3. 📋 Audit complet de toutes les 122 pages pour cohérence
4. 📋 Screenshots before/after pour validation

---

## Ressources

**Références craft-floor.md:**
- Section numbers: LIGNE 28
- Kicker/eyebrow: LIGNE 27  
- Same-size cards: LIGNE 24
- Sparklines/decoration: LIGNE 36
- Gradient text: LIGNE 33

**Fichiers à lire:**
- `.claude/skills/impeccable/skills/impeccable/SKILL.md`
- `.claude/skills/impeccable/skills/impeccable/reference/craft-floor.md`
- `.claude/skills/impeccable/skills/impeccable/reference/audit.md`

**Audits existants:**
- `VERIFY_UI_CONSISTENCY.md` - 11 pages incohérentes
- `VERIFY_TEXTES_FR.md` - 180 accents manquants

---

## Conclusion

**ProspectHub n'a pas de POV design.** C'est un assemblage de templates SaaS génériques avec des tells IA systématiques.

**Le produit ne peut pas être "poli"** dans son état actuel. Il doit être **redesigné avec une direction claire** : 

**Direction proposée:** "L'outil de vérification de données le plus fiable du marché français"

**Craft floor actuel:** 42/100  
**Craft floor cible:** 85/100 (après refonte)

**Temps estimé:** 2-3 semaines (1 designer + 1 dev)

**Priorité:** HAUTE - L'UI actuelle ne peut pas être présentée à des clients professionnels.
