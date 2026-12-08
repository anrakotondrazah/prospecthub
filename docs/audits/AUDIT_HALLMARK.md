# Audit Hallmark - ProspectHub CRM
**Date:** 2026-12-07  
**Auditeur:** Design Expert Senior (15+ ans)  
**Skill:** `.claude/skills/hallmark/skills/hallmark/SKILL.md`  
**Pages analysées:** 4 (Landing, Features, Pricing, About)

---

## Score Global: **68/100**

**Verdict:** "Made, mais perfectible"

Le site ProspectHub montre un effort de personnalisation (mascots, layouts variés, glass effects iOS) qui le distingue des templates générés. Cependant, plusieurs violations du Floor Hallmark et des incohérences dans l'application des tokens freinent le passage au niveau "Made not Generated" supérieur.

---

## 1. Analyse par Page

### 1.1 Page d'Accueil (`/`)

**Macrostructure:** Hybride **Narrative Workflow** (3 piliers, 3 étapes) + **Bento Grid** (features)

**Sections:**
1. Hero (headline + 2 CTAs + 3 checkmarks)
2. Trust badges (4 badges : RGPD, Hébergement, Uptime, Support)
3. Problème (3 colonnes rouges : fichiers périmés, numéros erronés, entreprises fermées)
4. Solution (3 piliers numérotés : Fraîcheur, Transparence, Simplicité)
5. Comment ça marche (3 étapes numérotées)
6. Features (6 cartes en grille 3x2)
7. Pricing (3 plans)
8. Early Access (3 bénéfices)
9. CTA final (gradient violet + grid pattern)
10. Footer (4 colonnes)

**Dealt Moments:**
- ✅ **Numbered badges** (1, 2, 3) sur les 3 piliers et 3 étapes - consistance forte
- ✅ **Grid pattern SVG** dans CTA final - texture subtile
- ✅ **Glass-iOS nav** - `glass-ios` class, sticky, backdrop-blur avancé
- ⚠️ **Sur-utilisation du gradient violet** - apparaît dans 4 sections (logo box, solution, CTA, footer social icons)

**Signature:** Les **3 piliers numérotés** (Fraîcheur, Transparence, Simplicité) avec badges ronds violet-gradient. C'est le moment mémorable, bien placé sur le first screen.

**Problèmes:**
- **Glow shadows** : `shadow-lg shadow-[#7C3AED]/20` sur logo, CTAs - violation de craft.md § 2 bans (glow shadows on dark, chromatic halos)
- **Tagline 9px** : `text-[9px]` sur "Our CRM is Your CRM" - en dessous du minimum lisible
- **Couleurs en dur** : `#7C3AED`, `#6D28D9`, `#147A3A`, etc. au lieu des tokens CSS définis
- **Hero benefits list** : 3 checkmarks horizontales lisibles mais légèrement denses sur mobile

**Score page:** 70/100

---

### 1.2 Features (`/features`)

**Macrostructure:** **Catalogue** (liste exhaustive de features par catégorie)

**Sections:**
1. Hero avec **Mascot "features"** (gauche)
2. 6 catégories de features (Leads, Base Entreprises, Analytics, Automatisation, Collaboration, Sécurité)
3. Integrations (grille 3x6 logos)
4. CTA final (gradient violet)
5. Footer (4 colonnes)

**Dealt Moments:**
- ✅ **Mascot personnalisé** type "features" - 2xl size, positionné à gauche
- ✅ **Icons SVG inline** (non Lucide) pour les 6 catégories
- ✅ **Hover gradient subtle** : `from-white/50 to-transparent` sur les cartes features
- ✅ **Layout asymétrique** : mascot à gauche, texte à droite (pas centré)

**Signature:** Le **mascot features** en 2xl, visible dès le hero, donne une identité forte à la page.

**Problèmes:**
- **Logos intégrations** : chemins hardcodés (`/logos/zapier.svg`) sans vérification d'existence
- **Glow shadows** : même problème que landing (`shadow-[#7C3AED]/10`)
- **Gradient violet CTA** : répétition du pattern landing (manque de variation)
- **Icônes catégories** : SVG paths inline complexes (auraient pu être des composants réutilisables)

**Score page:** 72/100

---

### 1.3 Pricing (`/pricing`)

**Macrostructure:** **Stat-Led** / **Comparison anatomy** (table de comparaison détaillée)

**Sections:**
1. Hero avec **Mascot "pricing"** (droite cette fois)
2. 3 plans (Free, Pro highlighted, Business)
3. Enterprise section (box gradient avec 6 features)
4. Tableau comparaison (4 catégories x features)
5. FAQ (8 questions en `<details>`)
6. CTA final
7. Footer

**Dealt Moments:**
- ✅ **Plan highlighted** : Pro avec `scale-105`, border violet, shadow violet
- ✅ **Mascot inversé** : à droite (vs gauche sur Features) - variation layout
- ✅ **FAQ `<details>`** : implémentation HTML sémantique avec icône rotate
- ✅ **Enterprise section** : traitement différencié (gradient + 6 features en grille)

**Signature:** Le **plan Pro highlighted** avec scale et ring violet. C'est le focal point immédiat.

**Problèmes:**
- **Badge "Le plus populaire"** : positioned absolute top-6 right-6, pourrait être coupé sur petits écrans
- **Glow shadows** : `shadow-xl shadow-[#7C3AED]/20` sur plan Pro
- **Tableau comparaison** : SVG check/cross inline, aurait pu être un composant
- **FAQ hover** : `group-open:rotate-180` sur chevron - bon pattern, mais manque de transition duration explicite

**Score page:** 74/100

---

### 1.4 About (`/about`)

**Macrostructure:** **Long Document** (prose narrative) + **Manifesto** (mission box)

**Sections:**
1. Hero avec **Mascot "about"** (droite)
2. Mission (box gradient violet + grid pattern)
3. Valeurs (4 cartes 2x2)
4. Team (4 membres en grille 4 colonnes)
5. Timeline (milestones chronologiques avec line verticale)
6. Stats (4 chiffres en grille)
7. CTA final (2 boutons : Commencer + On recrute)
8. Footer (layout horizontal simplifié)

**Dealt Moments:**
- ✅ **Timeline verticale** : border-left, dots colorés, structure chronologique claire
- ✅ **Mission box** : même traitement que CTA (grid pattern SVG) mais avec contenu prose
- ✅ **Team avatars** : circles gradient violet avec SVG user icon (pas de vraies photos - assumé)
- ✅ **CTA double** : "Commencer" + "On recrute" - variation vs pages précédentes

**Signature:** La **timeline verticale** avec dots violets et line. C'est l'élément narratif unique de cette page.

**Problèmes:**
- **Team bios** : noms inventés (Sophie Martin, Thomas Dubois, Claire Leroy) - violation Floor § 8 (never invented metrics, testimonial, logo wall)
- **Stats 50K+, 99.9%, 1000+** : chiffres ronds sans source - potentiellement inventés
- **Grid pattern** : réutilisé 3 fois (landing CTA, mission, final CTA) - devient un pattern
- **Footer simplifié** : layout différent vs autres pages (horizontal vs 4 colonnes) - manque de cohérence

**Score page:** 64/100 (pénalisé pour team/stats inventées)

---

## 2. Thème & Direction

**Theme inféré:** Custom (pas de theme catalogue identifié)

**Material:** Violet Electric (#7C3AED) + Glass Effects iOS  
**Voice:** B2B SaaS moderne, tonalité professionnelle mais accessible  
**Surfaces:** Cards avec `backdrop-blur-sm`, borders subtiles, hover states  
**Motion:** Transitions 250ms, hover lifts (-translate-y-1), pseudo-element fills  

**Posture couleur:** **Committed** (violet couvre 30-40% via gradients, backgrounds, shadows)  
Acceptable selon craft.md § 2, mais aux limites de la sur-utilisation.

---

## 3. Typographie

### Familles

**Body:** `var(--font-geist-sans), 'Inter', system-ui`  
**Mono:** `var(--font-geist-mono)`  

✅ **Geist Sans** est un choix acceptable (non-saturé selon fonts.md § Saturated)  
⚠️ **Pas de display face séparée** - tout est en Geist Sans  
⚠️ **Pas d'outlier** (mono utilisé seulement dans app, pas sur marketing)

### Tailles

| Role | Size | Line-height | Tracking | Conformité |
|------|------|-------------|----------|------------|
| H1 hero | 48px / 56px | 1.1 | -0.02em | ✅ Bon |
| H2 section | 36px / 42px | tight | — | ✅ Bon |
| Body large | 20px (xl) | relaxed | — | ✅ Au-dessus 16px |
| Body | 18px (lg) | relaxed | — | ✅ Bon |
| Small | 14px (sm) | — | — | ✅ Acceptable |
| Tagline | **9px** | — | wide | ⚠️ **Trop petit** |

**Problème majeur:** `text-[9px]` sur tagline "Our CRM is Your CRM" - illisible, en dessous du minimum 12px.

### Poids

**Problème:** Manque de **variation de poids** visible. Presque tout est en `font-bold` ou `font-semibold`.  
Selon craft.md § 1, il faut **3 poids max** avec des extrêmes contrastés (300/800 ou 400/700).

**Recommandation:** Utiliser `font-normal` (400) pour body, `font-semibold` (600) pour headings, `font-bold` (700) pour emphasis uniquement.

---

## 4. Palette Couleurs

### Tokens définis (globals.css)

```css
:root {
  --background: #ffffff;
  --foreground: #171717; /* ⚠️ Pas le #0D0F14 du CLAUDE.md */
  --accent-primary: #7C3AED;
  --accent-primary-hover: #6D28D9;
  --muted-foreground: #525252; /* ⚠️ Pas cohérent avec TSX */
  --border: #e5e5e5; /* ⚠️ Pas le #E2E4E6 du CLAUDE.md */
}
```

### Couleurs en dur dans TSX

**Problème majeur:** Les pages TSX utilisent des couleurs **hardcodées** au lieu des tokens CSS :

- `text-[#0D0F14]` au lieu de `text-foreground`
- `bg-[#7C3AED]` au lieu de `bg-accent-primary`
- `border-[#E2E4E6]` au lieu de `border-border`
- `shadow-[#7C3AED]/20` - glow shadows (violation)

**Impact:** Incohérence entre globals.css (`#171717`) et TSX (`#0D0F14`). Le design system n'est pas appliqué.

### Conformité Hallmark Floor § 20

**Floor 20:** "Every colour and every font goes through a token declared at `:root`. No literal colour past the token block."

⚠️ **Violation:** Couleurs littérales dans 100% des pages TSX.

### Problèmes palette

1. **Glow shadows** : `shadow-lg shadow-[#7C3AED]/20` - violation craft.md § 2 (chromatic halos, spotlights)
2. **Violet gradient body::before** : gradient radial violet en background global - acceptable mais lourd
3. **Sur-utilisation violet** : gradients dans 70% des CTAs et boxes
4. **Pas de variation** : toujours le même gradient `from-[#7C3AED] to-[#6D28D9]`

---

## 5. Layouts & Macrostructures

### Variation des layouts ✅

Chaque page utilise une **macrostructure différente** :
- Landing : Narrative Workflow + Bento
- Features : Catalogue
- Pricing : Stat-Led + Comparison
- About : Long Document + Manifesto

✅ **Bon point** : pas de template unique dupliqué (gate 32 passé).

### Compositions

**Nav:** Edge-aligned, wordmark + links + CTAs - consistant ✅  
**Hero:** Layouts variés (centré, asymétrique gauche/droite) ✅  
**Footer:** ⚠️ Incohérent (4 colonnes sur landing/features/pricing, horizontal sur about)  
**Cards:** Grilles 2x2, 3x2, 4 colonnes - variations ✅  

### Container & Gutters

**Container:** `max-w-7xl mx-auto` (1280px) - ✅ Cappé et centré  
**Gutters:** `px-6` (24px) - ✅ Consistant  
**Section gaps:** Variés (py-24, py-16) - ⚠️ Pas de scale tokenisé visible  

---

## 6. Motion & Interactions

### Transitions

**Pattern dominant:** `transition-all duration-[250ms] ease-out`

⚠️ **Problème:** `transition: all` est **interdit** par Floor § 10a ("Never transition: all").

**Conformité:** Devrait être `transition-colors duration-[250ms]` ou `transition-transform duration-[250ms]`.

### Hover states

**Pattern:** `-translate-y-1` + `shadow-lg`  
✅ Bon : transform + opacity (craft.md § 5)  
⚠️ Mais : glow shadows sur hover violent craft.md

### Pseudo-elements fills

**Pattern:** `before:content-[''] before:w-0 hover:before:w-full`

✅ **Excellent** : effet de fill horizontal avec pseudo-element, smooth et performant.

### Reduced motion

✅ `@media (prefers-reduced-motion: reduce)` implémenté dans globals.css pour glass-ios.

⚠️ **Manquant** : fallback reduced-motion pour les transitions hover dans TSX.

---

## 7. Dealt Moments (Signature)

### Moments forts identifiés

1. **Mascots personnalisés** (features, pricing, about) - signature visuelle unique ✅
2. **Glass-iOS nav** - backdrop-blur avancé avec inset shadows iOS-style ✅
3. **Numbered badges** (1, 2, 3) sur piliers et étapes - cohérence narrative ✅
4. **Timeline verticale** (about) - dots + line, structure chronologique ✅
5. **Grid pattern SVG** dans CTA boxes - texture subtile répétée ⚠️

### Score dealt moments: **7/10**

**Raisons:**
- Mascots : fort +3
- Glass effects : technique +2
- Numbered badges : narrative +2
- Grid pattern : répétitif -1 (utilisé 3 fois)
- Manque d'un dealt moment **unique par page** (trop de réutilisation)

---

## 8. Violations du Floor

### Liste des violations détectées

| # | Règle Floor | Violation | Localisation |
|---|-------------|-----------|--------------|
| **20** | Every colour via token | Couleurs hardcodées partout | Toutes pages TSX |
| **10a** | Never `transition: all` | `transition-all duration-[250ms]` | Boutons, cards |
| **8** | Never invented metrics | Team bios, stats 50K+ | /about |
| **— (craft)** | No glow shadows | `shadow-[#7C3AED]/20` | Toutes pages |
| **— (craft)** | 16px minimum | `text-[9px]` tagline | Nav |

### Score Floor: **12/16** (4 violations majeures)

---

## 9. Finish Review

### Checks passés ✅

- Hero headline + sentence + actions visibles at 1280x800
- Container cappé et centré (max-w-7xl)
- Pas d'emojis comme icônes
- Pas de middle-dot meta strings
- Pas de purple-blue gradient détecté
- Pas de card dans card
- Responsive: mobile-first avec breakpoints md/lg

### Checks échoués ⚠️

- Tagline 9px trop petite
- Tokens couleurs non utilisés
- `transition: all` au lieu de propriétés spécifiques
- Glow shadows chromatic (violet)
- Team/stats potentiellement inventées
- Footer layout incohérent

---

## 10. Recommandations Prioritaires

### Critique (bloquer le ship)

1. **Remplacer couleurs hardcodées par tokens**
   ```tsx
   // ❌ Avant
   <div className="bg-[#7C3AED] text-[#0D0F14]" />
   
   // ✅ Après
   <div className="bg-accent-primary text-foreground" />
   ```

2. **Supprimer glow shadows**
   ```tsx
   // ❌ Avant
   shadow-lg shadow-[#7C3AED]/20
   
   // ✅ Après
   shadow-lg (sans chromatic)
   ```

3. **Corriger tagline 9px → 11px minimum**
   ```tsx
   // ❌ Avant
   <span className="text-[9px]" />
   
   // ✅ Après
   <span className="text-[11px]" />
   ```

4. **Remplacer `transition-all` par propriétés**
   ```tsx
   // ❌ Avant
   transition-all duration-[250ms]
   
   // ✅ Après
   transition-colors duration-[250ms]
   transition-transform duration-[250ms]
   ```

### Haute priorité

5. **Vérifier team/stats authenticité**
   - Remplacer team bios par vraies personnes OU slots
   - Sourcer les stats (50K+ entreprises, 99.9% uptime)

6. **Homogénéiser footer layout**
   - Utiliser 4 colonnes partout OU horizontal partout

7. **Tokeniser section gaps**
   ```css
   :root {
     --space-section: 6rem; /* py-24 */
     --space-section-sm: 4rem; /* py-16 */
   }
   ```

### Moyenne priorité

8. **Ajouter display face séparée**
   - Envisager Clash Grotesk ou Rethink Sans pour headings
   - Garder Geist Sans pour body

9. **Réduire répétition gradient violet**
   - Varier avec `from-muted to-background`
   - Alterner CTA solid vs outline

10. **Créer composants réutilisables**
    - `<CheckIcon />`, `<Badge />`, `<GradientBox />`
    - Réduire duplication SVG inline

---

## 11. Palette Couleurs Recommandée

### Système actuel (à corriger)

```css
:root {
  /* Base */
  --background: #ffffff;
  --foreground: #0D0F14; /* ⚠️ Fixer incohérence avec #171717 */
  
  /* Neutrals (manquants) */
  --gray-50: oklch(98% 0.005 280);
  --gray-100: oklch(96% 0.008 280);
  --gray-200: oklch(92% 0.010 280); /* border actuel #E2E4E6 */
  --gray-300: oklch(88% 0.012 280);
  --gray-400: oklch(70% 0.014 280); /* muted-foreground */
  --gray-500: oklch(50% 0.016 280);
  --gray-600: oklch(40% 0.014 280);
  --gray-700: oklch(30% 0.012 280);
  --gray-800: oklch(20% 0.010 280);
  --gray-900: oklch(16% 0.008 280); /* foreground actuel */
  
  /* Accent (OK) */
  --accent: oklch(55% 0.22 290); /* #7C3AED */
  --accent-hover: oklch(50% 0.24 290); /* #6D28D9 */
  --accent-ink: oklch(98% 0.005 290); /* pour texte sur accent */
  
  /* Focus (OK) */
  --focus: oklch(58% 0.20 290); /* même hue que accent */
  
  /* Success, Error (OK) */
  --success: oklch(45% 0.15 150); /* #147A3A */
  --error: oklch(50% 0.18 20); /* #B42318 */
}
```

### OKLCH recommandé

Selon craft.md § 2, utiliser **OKLCH partout** avec :
- Paper L 92-98, chroma 0.005-0.015
- Ink L 16-24, chroma 0.005-0.014
- Neutrals tintés 0.005-0.018 vers hue accent (280-290)

---

## 12. Typographie Recommandée

### Système actuel

| Role | Font | Size | Weight |
|------|------|------|--------|
| Display | Geist Sans | 48-56px | bold |
| Heading | Geist Sans | 36-42px | bold |
| Body | Geist Sans | 18-20px | semibold |
| Small | Geist Sans | 14px | medium |

### Système recommandé

| Role | Font | Size | Weight | Tracking |
|------|------|------|--------|----------|
| **Display** | **Clash Grotesk** | clamp(3rem, 7vw, 4rem) | 700 | -0.03em |
| **Heading** | Clash Grotesk | 2.25rem (36px) | 600 | -0.02em |
| **Subheading** | Geist Sans | 1.25rem (20px) | 600 | -0.01em |
| **Body** | Geist Sans | 1rem (16px) | **400** | 0 |
| **Body large** | Geist Sans | 1.125rem (18px) | 400 | 0 |
| **Caption** | Geist Sans | 0.875rem (14px) | 500 | 0 |
| **Mono** | Geist Mono | 0.875rem | 400 | 0 |

**Raisons:**
- Clash Grotesk : non-saturé (fonts.md), contraste fort avec Geist Sans
- 3 poids uniquement : 400 (body), 600 (headings), 700 (display)
- Body en 400 (pas semibold) pour lisibilité longue

---

## 13. Conclusion & Next Steps

### Résumé

ProspectHub CRM montre des **signes de design intentionnel** (mascots, glass effects, layouts variés) qui le distinguent nettement d'un template généré. Cependant, **l'application incohérente du design system** (tokens non utilisés, couleurs hardcodées, glow shadows) et quelques **violations du Floor** (transition: all, 9px text, stats inventées) empêchent d'atteindre un score "Made not Generated" élevé.

### Score final: **68/100**

**Décomposition:**
- Layouts variés : +15
- Mascots signature : +10
- Glass effects iOS : +8
- Numbered badges : +5
- Typographie : +6 (pénalisé pour 9px)
- Palette couleurs : +8 (pénalisé pour hardcode + glow)
- Motion : +5 (pénalisé pour transition: all)
- Floor violations : -10
- Finish issues : -5

### Roadmap vers 85+/100

**Phase 1 (Critique - 1 jour)**
1. Remplacer couleurs hardcodées par tokens Tailwind
2. Supprimer glow shadows (chromatic)
3. Corriger tagline 9px → 11px
4. Remplacer `transition-all` par propriétés spécifiques

**Phase 2 (Haute priorité - 2 jours)**
5. Vérifier authenticité team/stats
6. Homogénéiser footer layout
7. Tokeniser section gaps
8. Ajouter fallback reduced-motion pour hovers

**Phase 3 (Amélioration - 3 jours)**
9. Intégrer Clash Grotesk pour display
10. Réduire répétition gradient violet
11. Créer composants réutilisables (icons, badges)
12. Migrer vers OKLCH

### Estimation gain

- Après Phase 1 : **78/100** (+10)
- Après Phase 2 : **82/100** (+4)
- Après Phase 3 : **88/100** (+6)

---

**Audit terminé.**  
Prochaine étape : Implémenter les corrections Critique (Phase 1) avant build/commit.
