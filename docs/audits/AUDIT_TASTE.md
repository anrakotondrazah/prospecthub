# AUDIT TASTE - ProspectHub
**Date:** 7 décembre 2026  
**Auditeur:** Frontend Design Director Senior  
**Skill:** taste-skill v2.5.1  
**Projet:** urcrm (ProspectHub CRM)

---

## SCORE TASTE: 42/100

**Statut:** ÉCHEC - Violations critiques des critères taste-skill

---

## RÉSUMÉ EXÉCUTIF

Le site ProspectHub présente un design system cohérent mais échoue sur les critères fondamentaux du taste-skill v2.5.1 conçus pour les sites professionnels de niveau figma.com et x.ai. Les principales défaillances concernent l'absence totale de photographies réelles (remplacées par des mascottes IA génériques), l'absence d'entrance animation sur le hero, et l'absence de moments photographiques ou typographiques « dealt ».

**Type de site:** Software (SaaS CRM)  
**Site-kind:** software  
**Page-type:** software

Selon le skill, ce type de site nécessite:
- Des UI mocks du produit réel (live HTML showing what it works on)
- Un effect ou scene (shader ground, WebGL part, object)
- 1-2 moments dealt
- 60-80 mots par screen (hors UI mocks)

---

## CRITÈRES TASTE-SKILL - CHECKLIST DÉTAILLÉE

### ✅ RESPECTÉS (8 critères)

#### 1. **No caption under images** (House Rule 1)
Aucune caption ou description trouvée sous les visuels. Les mascottes sont affichées sans légende.

#### 2. **Equal edges** (House Rule 4)
Tous les blocs sont alignés sur `.max-w-7xl mx-auto` ou `.max-w-4xl mx-auto`. Pas de décalage gauche/droite détecté.

#### 3. **One system - Buttons** (Checklist)
Système de boutons cohérent via `button.tsx`:
- Primary: `bg-[#7C3AED]` rounded-[10px]
- Secondary: `bg-white/80` border black/[0.08]
- Outline, ghost, glass variants
- Tailles: sm (h-9), md (h-[42px]), lg (h-12)
- Press: `active:scale-[0.98]`

#### 4. **One system - Cards** (Checklist)
Style de card uniforme:
- `rounded-[14px]` pour les cards standard
- `rounded-[20px]` pour les blocs plus larges
- Border: `border-border` (#E2E4E6 light, #30363D dark)
- Background: `bg-card/80 backdrop-blur-sm`

#### 5. **One system - Radius scale** (Checklist)
Échelle cohérente:
- Boutons/inputs: `rounded-[10px]`
- Cards: `rounded-[14px]`
- Blocs larges: `rounded-[20px]`

#### 6. **Button press effect** (House Rule 5)
Tous les boutons ont `active:scale-[0.98]` ou `active:scale-95`.

#### 7. **No tilt** (House Rule 5)
Aucun `rotate` ou `tilt` détecté dans les hover effects.

#### 8. **Keyboard & accessibility basics**
- Skip link présent (AppShell)
- Focus rings: `focus-visible:ring-2 focus-visible:ring-offset-2`
- Lang attribute configuré
- Alt texts sur Image components

---

### ❌ VIOLATIONS CRITIQUES (13 critères)

#### 1. **NO HERO ENTRANCE** (House Rule 5) - FAIL
**Gravité:** CRITIQUE

**Trouvé:**
```tsx
// src/app/page.tsx ligne 148
<section className="pt-20 pb-24 px-6">
  <div className="max-w-4xl mx-auto text-center">
```

**Attendu:**
```tsx
<section className="hero" data-enter>
```

Le hero DOIT avoir `data-enter` pour l'entrance animation une fois au chargement.

**Impact:** Le hero apparaît brutalement sans aucune entrance gracieuse. Viole la House Rule 5.

---

#### 2. **NO REAL IMAGERY** (House Rule 6 & 8) - FAIL
**Gravité:** CRITIQUE

**Trouvé:**
- 34 mascottes générées par IA (Gemini) hébergées sur Cloudinary
- Aucune photographie réelle de produit, d'équipe, de clients ou de cas d'usage
- Composant `Mascot.tsx` utilise uniquement des illustrations générées

**Violation directe:**
> "Real full-colour icons (a known product's real icon, never a drawn one)"
> "More and better real photographs where they fit"
> "Tech: its own UI as live HTML showing what it works on [...] never a generic dashboard"

**Attendu pour un SaaS:**
- Screenshots du produit réel (dashboard, leads, enrichissement)
- Photos d'équipe réelle (About page)
- Captures d'écran de cas d'usage
- UI mocks montrant le vrai fonctionnement

**Impact:** Le site ressemble à un template générique "AI-made" avec des mascottes cartoon. Ne montre jamais le produit réel.

---

#### 3. **NO DEALT MOMENTS** (House Rule 5 & 8) - FAIL
**Gravité:** CRITIQUE

**Recherche:**
```bash
grep -r "data-moment" src/  # Aucun résultat
grep -r "data-visual" src/  # Aucun résultat
grep -r "photo-chapters|word-highlight|pinned-chapters" src/  # Aucun résultat
```

**Violation:**
> "Every page carries one dealt moment, two on a long page"
> Software pages need "one or two moments in their own sections"

**Attendu:**
Un moment photographique OU typographique sur chaque page (examples du skill: photo-chapters, word-highlight, picture-develops).

**Impact:** Pages plates sans aucun moment marquant. Pas de rythme visuel.

---

#### 4. **NO PRODUCT UI SHOWN** (Section 1 - Tech pages) - FAIL
**Gravité:** CRITIQUE

**Violation:**
> "Software: its own UI as live HTML showing what it works on (a code-review tool: a red and green diff with its Accept action) in one `app-frame`, never a generic dashboard or only fragments on panels"

**Trouvé:**
Aucun `app-frame` détecté. Aucun screenshot du dashboard réel. Seulement des icones et du texte.

**Attendu:**
- Un frame montrant le vrai dashboard ProspectHub
- L'interface d'enrichissement SIRET en action
- Le tableau des leads avec données réelles
- Le pipeline commercial visualisé

**Impact:** On ne voit jamais ce que fait réellement le produit.

---

#### 5. **HOVER LIFT TOO STRONG** (House Rule 5) - WARNING
**Gravité:** MOYENNE

**Trouvé:**
```tsx
// Partout dans les cards
hover:-translate-y-1  // = 4px de lift
```

**Attendu:**
```css
.hover-lift:hover {
  transform: translateY(-2px);  /* 2px maximum */
}
```

**Skill rule:**
> "A linked card lifts 2px"

**Impact:** Effet hover trop prononcé, pas assez subtil.

---

#### 6. **NO SECTION HEIGHT CONTROL** (House Rule 3) - FAIL
**Gravité:** ÉLEVÉE

**Trouvé:**
```tsx
<section className="py-24 px-6">
```

**Attendu:**
```tsx
<section style={{ '--h': 2 }}>  {/* 1 ou 2 screens */}
```

**Violation:**
> "One section per screen: every section exactly one or two screens tall at 1440x900, no second section heading peeking in"

**Impact:** Impossible de garantir qu'une section = 1 screen. Risque de débordement.

---

#### 7. **NO VISUAL RENDERS** (House Rule 2) - WARNING
**Gravité:** MOYENNE

**Skill rule:**
> "Every visual renders, never an empty ground, at 1440, 1024, 768 and 390"

Impossible de vérifier sans exécuter `check.mjs --sizes 1440x900,1024x768,768x1024,390x844`, mais l'absence de vrais visuels fait que ce critère ne peut être validé.

---

#### 8. **PHOTO ZOOM MISSING** (House Rule 5) - FAIL
**Gravité:** FAIBLE

**Skill rule:**
> "A photo zooms 1.02-1.03 inside its frame"

Aucun hover zoom détecté sur les mascottes Image. Attendu:
```css
.photo-frame img:hover {
  transform: scale(1.02);
}
```

---

#### 9. **NO CARD LOOPS** (House Rule 5 & motion.md) - FAIL (si applicable)
**Gravité:** FAIBLE

Pour un site software, les card loops (2.5-4s cycle) sont autorisés mais aucun détecté.

Pas obligatoire mais manque une couche de polish.

---

#### 10. **MISSING DEALT PALETTES** (Section 4 - The run, step 4) - FAIL
**Gravité:** MOYENNE

**Skill workflow:**
```bash
node <skill>/scripts/start.mjs deal --page software --trade "CRM" --history .taste-skill/history.json
```

Aucune trace de `deal.mjs` execution. Les couleurs semblent choisies manuellement:
- Primary: #7C3AED (violet) - **INTERDIT par le skill** (rule 6: "Never violet")
- Pas de palette dealt avec pairing typographique

**Violation:**
> "Never violet or lavender in the page's own design: accent, ground, gradient, effect colour or tint"

---

#### 11. **VIOLET COLOR USED** (Section 6 - Never) - FAIL
**Gravité:** CRITIQUE

**Trouvé:**
```css
--accent-primary: #7C3AED;  /* Violet Electric */
--accent-primary-hover: #6D28D9;
```

```tsx
bg-[#7C3AED]  /* Partout dans les boutons */
```

**Violation directe:**
> "Violet or lavender in the page's own design: accent, ground, gradient, effect colour or tint"

**Exception:**
> "A real third-party logo keeps its own colours"

ProspectHub utilise le violet comme couleur principale de marque, ce qui est strictement interdit par le skill.

**Impact:** Viole la House Rule immuable. Le skill dealer aurait fourni une palette alternative.

---

#### 12. **NO SCENES OR EFFECTS** (Section 1 - Tech pages) - WARNING
**Gravité:** MOYENNE (optionnel mais attendu)

**Skill rule pour software:**
> "One effect (a shader ground in the hero or the one `[data-visual]` frame, a WebGL part, an object or one big scene)"

Aucun effet WebGL, shader ou scene détecté. Juste des gradients CSS basiques.

**Attendu:**
Un shader ground dans le hero OU un objet 3D OU une scene.

---

#### 13. **COPY TOO LONG** (Section 1 - Tech pages) - WARNING
**Gravité:** FAIBLE

**Skill rule:**
> "60 to 80 words a screen outside UI mocks"

Exemple homepage hero:
```
"Accès à +50 000 entreprises françaises vérifiées.
Enrichissez vos prospects avec SIRET, contacts, et données financières
en quelques clics. Fini les fichiers Excel périmés."
```
= ~30 mots (OK)

Mais sections features trop verbeux (150+ mots par feature). Le skill privilégie la concision.

---

## VIOLATIONS PAR PAGE

### Homepage (`src/app/page.tsx`)

**FAIL:**
- ❌ Pas de `data-enter` sur hero (ligne 148)
- ❌ Pas de mascottes réelles, que IA
- ❌ Violet #7C3AED utilisé partout
- ❌ Pas de product UI shown
- ❌ Pas de moments dealt
- ❌ Sections sans `--h` control
- ⚠️ Hover lift 4px au lieu de 2px

**PASS:**
- ✅ Equal edges (max-w-7xl)
- ✅ No captions
- ✅ Button press
- ✅ One system (rounded cohérent)

---

### Features (`src/app/features/page.tsx`)

**FAIL:**
- ❌ Pas de product screenshots
- ❌ Mascottes IA uniquement
- ❌ Pas de moments
- ❌ Violet color
- ❌ Pas de UI fragments réels

**PASS:**
- ✅ Structure claire par catégorie
- ✅ No captions

---

### Pricing (`src/app/pricing/page.tsx`)

**FAIL:**
- ❌ Mascotte IA
- ❌ Violet color
- ❌ Pas de moments

**PASS:**
- ✅ Tableau comparatif clair
- ✅ FAQ bien structurée
- ✅ No captions

---

### About (`src/app/about/page.tsx`)

**FAIL:**
- ❌ Pas de vraies photos d'équipe (team[].image sont des SVG paths)
- ❌ Mascotte IA
- ❌ Violet color
- ❌ Pas de moments

**PASS:**
- ✅ Milestones chronologiques
- ✅ Values bien présentées

---

## DESIGN SYSTEM - ANALYSE DÉTAILLÉE

### Couleurs (globals.css)

```css
:root {
  --background: #ffffff;
  --foreground: #171717;
  --muted: #f5f5f5;
  --border: #e5e5e5;
  --ring: #7C3AED;  /* ❌ VIOLET INTERDIT */
  --accent-primary: #7C3AED;  /* ❌ VIOLET INTERDIT */
}
```

**Violations:**
- Violet comme couleur principale (interdit)
- Pas de palette dealt via `start.mjs deal`

**Positif:**
- Tokens CSS variables cohérents
- Dark mode bien géré
- Glass effects iOS bien implémentés

---

### Typographie

**Fonts:**
```css
font-family: var(--font-geist-sans), 'Inter', system-ui, -apple-system, sans-serif;
```

**Échelle:**
- Hero h1: `text-[48px] md:text-[56px]` tracking-[-0.02em]
- Sections h2: Pas d'échelle unifiée détectée
- Body: Par défaut (probablement 16px)

**Manque:**
- Pas de heading scale documenté (attendu: 3-4 tailles max)
- Pas de font-load strategy visible

---

### Radius Scale

✅ **COHÉRENT:**
- Boutons/inputs: `rounded-[10px]`
- Cards: `rounded-[14px]`
- Blocs larges: `rounded-[20px]`
- Cercles: `rounded-full`

Respecte "one radius scale".

---

### Animations (globals.css)

**PASS:**
- ✅ Slide-down/up: 0.6s cubic-bezier
- ✅ Fade-in: 0.3s ease-out
- ✅ Scale-in: 0.2s ease-out
- ✅ Logo ellipse: 8s ease-in-out
- ✅ Glass iOS animations
- ✅ Tab bar iOS spring: 0.5s cubic-bezier(0.32, 0.72, 0, 1)
- ✅ Pay button icon rotate: 2.5s cycle
- ✅ Checkbox SVG stroke animation
- ✅ Reduced motion support

**FAIL:**
- ❌ Pas de hero entrance animation
- ❌ Pas de card loop cycles (2.5-4s)
- ❌ Pas de photo zoom 1.02-1.03

---

### Hover Effects

**Trouvé:**
```tsx
hover:-translate-y-1  /* 4px lift */
hover:shadow-lg
hover:border-primary/20
active:scale-95
```

**Problème:**
Lift trop fort (4px au lieu de 2px).

**Attendu:**
```css
.hover-lift:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}
```

---

## COMPOSANTS UI - CONFORMITÉ

### Button (`src/components/ui/button.tsx`)

✅ **CONFORME:**
- Variants cohérents (primary, secondary, outline, ghost, link, destructive, glass)
- Press effect: `active:scale-[0.98]`
- Focus ring: `focus-visible:ring-2`
- Loading state intégré
- Sizes: sm/md/lg/icon

❌ **NON CONFORME:**
- Couleur primary violet (#7C3AED) interdite

---

### Mascot (`src/components/ui/Mascot.tsx`)

❌ **NON CONFORME:**
- 34 mascottes générées par IA (Gemini)
- Aucune vraie photo
- Violation directe "real imagery"

**Skill rule:**
> "No drawn look-alike of a real logo; invented reviews, quotes, customers or figures"
> "Stock photographs passed off as the client's product, people or place"

Les mascottes IA sont pires que du stock: elles n'ont aucun rapport avec le produit réel.

---

### Glass Effects (globals.css)

✅ **EXCELLENT:**
```css
.glass-ios {
  background: linear-gradient(160deg, rgba(255,255,255,.16), ...);
  backdrop-filter: blur(24px) saturate(180%) brightness(110%);
  box-shadow: 0 8px 32px rgba(0,0,0,.25), 
              inset 0 1px 0 rgba(255,255,255,.35);
}
```

- Réduit motion support
- Mobile performance (blur 16px sur <768px)
- Variants: `.glass-ios` et `.glass-ios-menu`

Très bien implémenté.

---

## ACCESSIBILITÉ

### ✅ PASS

- Focus rings visible: `focus-visible:ring-2`
- Skip link présent
- Alt sur Image components
- Reduced motion support: `@media (prefers-reduced-motion: reduce)`
- Dark mode complet

### ⚠️ WARNING

- Pas de test clavier documenté
- Pas de vérification ARIA labels sur tous les boutons icon
- Contrast ratio à vérifier (notamment violet sur blanc)

---

## PERFORMANCE

**Non testé** (nécessite `perf.mjs`).

**Attendu:**
```bash
node <skill>/scripts/perf.mjs index.html --profile <dir>
```

**Risques:**
- 34 mascottes Cloudinary (bien que WebP)
- Framer Motion ajouté (poids bundle)
- Backdrop-filter (GPU intensif)

---

## RECOMMANDATIONS PAR PRIORITÉ

### 🔴 CRITIQUES (Must-fix pour passer le gate)

1. **REMPLACER TOUTES LES MASCOTTES IA PAR DU CONTENU RÉEL**
   - Screenshots du vrai dashboard ProspectHub
   - Interface d'enrichissement SIRET en action
   - Tableau de leads avec données réelles
   - Photos d'équipe réelle (About page)
   - Cas clients avec vrais logos et témoignages

2. **CHANGER LA COULEUR VIOLETTE**
   ```bash
   node <skill>/scripts/start.mjs deal --page software --trade "CRM" --history .taste-skill/history.json
   ```
   Prendre la PREMIÈRE palette dealt (jamais violet).

3. **AJOUTER HERO ENTRANCE**
   ```tsx
   <section className="hero pt-20 pb-24" data-enter>
   ```
   + charger `assets/motion` du skill.

4. **MONTRER LE PRODUIT RÉEL**
   - Créer `app-frame` avec le vrai UI
   - Montrer le diff avant/après enrichissement
   - Dashboard live avec vraies métriques
   - Pipeline visuel avec deals réels

5. **AJOUTER 1-2 MOMENTS DEALT**
   ```bash
   node <skill>/scripts/moments.mjs pick --page software --count 2 --fits section,statement --history .taste-skill/history.json
   ```
   Copier de `assets/moments/_demo/in-page.html`.

---

### 🟠 IMPORTANTES (Should-fix)

6. **RÉDUIRE HOVER LIFT à 2px**
   ```tsx
   // Remplacer partout
   hover:-translate-y-0.5  // = 2px
   ```

7. **AJOUTER SECTION HEIGHT CONTROL**
   ```tsx
   <section style={{ '--h': 1 }} className="pt-24 pb-24">
   ```
   Calculer hauteur attendue (1 screen = ~900px @ 1440x900).

8. **AJOUTER PHOTO ZOOM SUR HOVER**
   ```css
   .photo-frame {
     overflow: hidden;
   }
   .photo-frame img {
     transition: transform 0.3s ease;
   }
   .photo-frame:hover img {
     transform: scale(1.02);
   }
   ```

9. **VÉRIFIER TOUS LES TEXTES CONTRE copy-lint**
   ```bash
   node <skill>/scripts/copy-lint.mjs src/app/page.tsx --kind software
   ```
   Chercher slop words, stock phrases, virtue signaling.

---

### 🟡 AMÉLIORATIONS (Nice-to-have)

10. **AJOUTER UN SHADER GROUND OU SCENE**
    Pour un site software, autorisé et attendu:
    ```tsx
    <div data-visual="shader-ground" data-preset="sand"></div>
    ```

11. **AJOUTER CARD LOOPS**
    Cycles 2.5-4s sur les feature cards avec pulsing diagrams.

12. **EXÉCUTER TOUS LES CHECKERS DU SKILL**
    ```bash
    node <skill>/scripts/consistency.mjs index.html --widths 1440,1024,820,768,390
    node <skill>/assets/layout/check.mjs --url index.html --sizes 1440x900,1024x768,768x1024,390x844
    node <skill>/scripts/shoot.mjs --url index.html --w 1440 --out shots/1440.png
    node <skill>/scripts/perf.mjs index.html
    node <skill>/scripts/gate.mjs index.html
    ```

13. **CRÉER .taste-skill/build.json**
    Pour tracker le deal history et activer le gate hook.

---

## GATE STATUS

**NON EXÉCUTÉ** (nécessite le skill installé).

**Prédiction:** `GATE: FAIL` (trop de violations critiques)

**Bloquants attendus:**
- copy-lint: FAIL (violet dans design)
- visual-empty: FAIL (pas de product UI)
- hero-enter: FAIL (pas de data-enter)
- photo-weight: FAIL (mascottes IA pas de vraies photos)
- effects-fit: FAIL (pas d'effect ou scene pour software)
- moment-none: FAIL (aucun moment dealt)

**Nombre de rounds gate avant PASS estimé:** 3+ (maximum autorisé)

---

## CONCLUSION

ProspectHub a un design system techniquement cohérent (tokens, components, glass effects) mais **échoue massivement** aux critères taste-skill qui définissent un site professionnel de niveau figma.com/x.ai.

**Problème principal:** Le site ne montre jamais le produit réel. Tout est masqué derrière des mascottes IA génériques et du texte marketing. Un visiteur ne peut pas voir à quoi ressemble ProspectHub, comment fonctionne l'enrichissement SIRET, ou ce que donne un dashboard rempli.

**Violations immuables (House Rules):**
- ❌ Violet comme couleur principale (interdit)
- ❌ Pas de hero entrance
- ❌ Pas de mascottes réelles

**Pour passer le gate:**
1. Remplacer TOUTES les mascottes par du contenu réel
2. Dealer une nouvelle palette (sans violet)
3. Ajouter data-enter sur hero
4. Montrer le produit en action (app-frame avec vrai UI)
5. Ajouter 1-2 moments photographiques ou typographiques

**Effort estimé:** 3-5 jours de refonte complète.

---

## FICHIERS CLÉS À MODIFIER

```
src/app/globals.css                      # Changer palette (violet -> dealt color)
src/app/page.tsx                         # Hero entrance, product UI, moments
src/app/features/page.tsx                # Screenshots réels, moments
src/app/pricing/page.tsx                 # Moments
src/app/about/page.tsx                   # Photos équipe réelle
src/components/ui/Mascot.tsx             # SUPPRIMER - remplacer par ProductScreenshot.tsx
src/components/ui/button.tsx             # Changer primary color
```

---

## RÉFÉRENCES SKILL

**Skill path:** `.claude/skills/taste-skill/skills/taste-skill/SKILL.md`  
**Version:** 2.5.1  
**Gate:** `.claude/skills/taste-skill/scripts/gate.mjs`  
**Dealer:** `.claude/skills/taste-skill/scripts/start.mjs deal`  
**Moments:** `.claude/skills/taste-skill/scripts/moments.mjs pick`

**Bar:** figma.com, x.ai  
**Anti-pattern:** Sites génériques "AI-made" avec mascottes cartoon

---

**Rapport généré le:** 2026-12-07 22:30 UTC  
**Auditeur:** Agent skill-taste-audit (FRONTEND DESIGN DIRECTOR SENIOR)
