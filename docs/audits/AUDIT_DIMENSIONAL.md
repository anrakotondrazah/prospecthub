# Audit Dimensional Design — ProspectHub CRM

**Date:** 2026-12-07  
**Auditeur:** 3D/Depth Design Expert Senior (15+ ans experience VFX)  
**Projet:** ProspectHub CRM  
**Stack:** Next.js 15, React 19, Tailwind CSS 4  
**Reference:** `.claude/skills/dimensional-drawing/`

---

## Score Global: **62/100** ⚠️

**Niveau:** Bon design plat moderne, **mais profondeur dimensionnelle incohérente**

### Verdict

ProspectHub a un design visuel cohérent et professionnel, avec de beaux effets glass iOS et des animations fluides. **Cependant**, la profondeur spatiale manque de système rigoureux: z-index arbitraires, shadows ad-hoc sans variables codifiées, et absence d'échelle dimensionnelle claire. Pour atteindre la qualité Apple/dimensional-drawing, il faut introduire un **système de coordonnées spatiales** avec variables nommées.

---

## 1. Shadows (Y, BL, SP, E#) — **55/100** ⚠️

### Points Positifs

- **Direction cohérente:** Toutes les shadows viennent du haut (Y positif: `0 4px`, `0 8px`, `0 12px`)
- **Tailwind scale utilisée:** `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`
- **Custom shadows glass définis:**
  ```css
  --shadow-glass: 0 4px 16px rgba(0, 0, 0, 0.08);
  --shadow-glass-sm: 0 2px 8px rgba(0, 0, 0, 0.05);
  ```
- **Adaptation dark mode:** Alpha plus élevée (0.4 vs 0.08) = cohérent

### Problèmes Critiques

#### 1.1. Pas de système de variables E# (Envelope)

**Manquant:** Un système codifié de profondeurs d'ombre type dimensional-drawing:
```css
/* DEVRAIT AVOIR (exemple dimensional-drawing) */
--Y-offset: 4px;    /* vertical offset */
--BL-blur: 16px;    /* blur radius */
--SP-spread: 0px;   /* spread radius */

--E1-top: 0 2px 8px rgba(0,0,0,0.05);    /* Niveau 1: Elevated cards */
--E2-modal: 0 8px 24px rgba(0,0,0,0.12); /* Niveau 2: Modals */
--E3-dropdown: 0 12px 32px rgba(0,0,0,0.18); /* Niveau 3: Dropdowns */
--E4-mega: 0 24px 48px rgba(0,0,0,0.25); /* Niveau 4: Mega menus */
```

**Actuellement:** Shadows inline partout, pas de variables sémantiques:
```tsx
// ❌ Incohérent - valeurs arbitraires
<div className="shadow-xl" /> 
<div className="shadow-lg border" />
<div className="shadow-sm hover:shadow-md" />
```

**Impact:** Impossible de savoir quel élément est "plus haut" spatialement qu'un autre.

#### 1.2. Shadow blur incohérent avec distance

Tailwind par défaut:
- `shadow-sm`: `0 1px 2px` (blur 2px)
- `shadow-md`: `0 4px 6px` (blur 6px)
- `shadow-lg`: `0 10px 15px` (blur 15px)
- `shadow-xl`: `0 20px 25px` (blur 25px)

**Problème:** Ratio blur/offset non linéaire. Dans un système spatial cohérent, blur devrait = `2-3 × offset`.

**Apple fait:** `0 8px 24px` (ratio 3:1), `0 4px 16px` (ratio 4:1)

#### 1.3. Shadows hover cassent la cohérence spatiale

```tsx
// ❌ Hover shadow PLUS PETITE que static
<div className="shadow-xl hover:shadow-2xl" />  // OK
<div className="shadow-sm hover:shadow-md" />   // OK
<div className="border hover:shadow-sm" />      // ❌ Apparaît soudainement
```

**Solution dimensionnelle:** Les surfaces doivent avoir une altitude de base, le hover **translates Y** vers le haut:
```tsx
// ✅ Apple pattern
<div className="shadow-sm hover:shadow-md hover:-translate-y-1" />
```

---

## 2. Z-index Scale — **48/100** 🔴

### État Actuel

**Trouvé dans le code:**
```css
/* globals.css */
z-index: 1;    /* body */
z-index: -1;   /* gradient bg */
z-index: 2;    /* tab label */

/* Components */
z-[1], z-[-1], z-[2], z-[10], z-[20], z-[50], z-[100]
```

**Problème:** Pas d'échelle cohérente. Valeurs choisies arbitrairement.

### Ce Que Le Skill Dimensional-Drawing Recommande

Un système de **stack layers** nommé:

```css
/* SYSTEM SPATIAL RECOMMANDÉ */
--z-base: 0;          /* Canvas */
--z-content: 1;       /* Content normal */
--z-elevated: 10;     /* Cards, elevated surfaces */
--z-sticky: 20;       /* Sticky headers */
--z-dropdown: 30;     /* Dropdowns, popovers */
--z-modal-backdrop: 40; /* Modal scrim */
--z-modal: 50;        /* Modal dialog */
--z-toast: 60;        /* Toasts, notifications */
--z-tooltip: 70;      /* Tooltips */
```

**Actuellement manquant:**
- Pas de variables nommées
- Gaps incohérents (1, 2, 10, 20, 50, 100)
- Impossible de savoir où insérer un nouveau layer

### Problèmes Trouvés

#### 2.1. Z-index inline partout

```tsx
// ❌ Pas de sémantique
className="z-[1]"      // Qu'est-ce que ça signifie?
className="z-[50]"     // Pourquoi 50?
className="z-[100]"    // Niveau slider toggle
```

#### 2.2. Conflits potentiels

```tsx
// MegaMenu.tsx ligne 107
className="shadow-xl z-50"  // Modal/Mega menu

// LeadsTable.tsx ligne 11
className="shadow-2xl z-50" // Sidebar

// TicketControls.tsx ligne 47
className="z-50"            // Toast
```

**Problème:** 3 éléments différents au même z-index = risque de conflit si affichés ensemble.

---

## 3. Glass Effects — **78/100** ✅

### Points Positifs

**Excellente implémentation iOS-style:**

```css
.glass-ios {
  background: linear-gradient(160deg, 
    rgba(255,255,255,.16), 
    rgba(255,255,255,.04) 40%, 
    rgba(255,255,255,.07)
  );
  backdrop-filter: blur(24px) saturate(180%) brightness(110%);
  box-shadow: 
    0 8px 32px rgba(0,0,0,.25),                      /* Profondeur */
    inset 0 1px 0 rgba(255,255,255,.35),            /* Specular top */
    inset 0 0 0 1px rgba(255,255,255,.14);          /* Inner glow */
  border: 1px solid rgba(255,255,255,.12);
}
```

**Ce qui est bien:**
- ✅ Inset shadows pour créer depth interne
- ✅ Gradient subtil (160deg direction cohérente)
- ✅ Multi-pass blur + saturate + brightness (Apple technique)
- ✅ Adaptation dark mode
- ✅ Performance mobile: blur réduit à 16px
- ✅ Accessibilité: `prefers-reduced-motion` fallback

### Problèmes Mineurs

#### 3.1. Direction gradient incohérente avec lumière

```css
/* Glass gradient: 160deg (bottom-left → top-right) */
background: linear-gradient(160deg, rgba(...));

/* Mais shadow: vient du haut (0 8px) */
box-shadow: 0 8px 32px rgba(...);
```

**Dans un système cohérent:** Si lumière vient du haut (top), gradient devrait aller `180deg` (top → bottom) pour simuler réflexion spéculaire.

**Apple fait:** Gradients verticaux (0deg ou 180deg) pour cohérence avec lumière zénithale.

#### 3.2. Pas de variables pour inset depths

```css
/* MANQUANT */
--inset-highlight: inset 0 1px 0 rgba(255,255,255,.35);
--inset-glow: inset 0 0 0 1px rgba(255,255,255,.14);
```

Actuellement inline dans `.glass-ios`, donc non réutilisable ailleurs.

---

## 4. Depth & Perspective — **55/100** ⚠️

### Points Positifs

**Hover depth utilisé:**
```css
.hover-lift:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}
```

**Scale press feedback:**
```css
.active-press:active {
  transform: scale(0.98) translateY(0);
}
```

**Bon:** Translate Y + shadow cohérents = simule élévation

### Problèmes

#### 4.1. Pas de perspective 3D

Aucun usage de:
```css
/* MANQUANT */
perspective: 1200px;
transform: rotateX(2deg) rotateY(-1deg);
transform-style: preserve-3d;
```

**Impact:** Design reste 2.5D (ombres plates), pas de vraie profondeur spatiale type Apple Keynote cards.

#### 4.2. Pas de projection axonométrique

Le skill `dimensional-drawing` utilise des projections exploded (axono):
```css
/* Exploded projection dans le skill */
matrix(.94s, .17s, −.34s, .47s, tx, ty−z)
```

**ProspectHub:** Aucune projection, donc pas de vue éclatée des layers.

**Usage possible:** Onboarding animations, feature showcases (montrer les layers stack).

#### 4.3. Pas de depth motion parallax

```tsx
// MANQUANT: Parallax scroll pour depth
onScroll={() => {
  bg.style.transform = `translateY(${scrollY * 0.3}px)`;
  cards.style.transform = `translateY(${scrollY * 0.1}px)`;
}}
```

**Impact:** Scroll semble plat, pas de sensation de profondeur spatiale.

---

## 5. Coherence Direction Lumière — **72/100** ✅

### Analyse

#### Light Source Position

**Détecté:**
- Shadows: `0 4px`, `0 8px`, `0 12px` = **lumière zénithale** (top center)
- Gradients: `radial-gradient(ellipse 100% 80% at 50% -20%)` = **source au-dessus du viewport**
- Inset highlights: `inset 0 1px 0` = **reflet top edge**

**Cohérent:** Oui, toute la lumière vient du haut. ✅

#### Incohérences Mineures

**1. Glass gradient direction (160deg)**
```css
/* Devrait être 180deg pour cohérence avec lumière top */
background: linear-gradient(160deg, ...); /* ❌ Diagonal */
```

**2. Buttons gradients multiples directions**
```tsx
// about.page.tsx
className="bg-gradient-to-br from-[#7C3AED] to-[#6D28D9]" /* bottom-right */

// vs

// body::before gradient
background: radial-gradient(ellipse 100% 80% at 50% -20%, ...) /* top center */
```

**Solution:** Choisir UNE direction de lumière (recommandé: **top center**) et aligner tous gradients.

---

## 6. Radius (R#) — **80/100** ✅

### Points Positifs

**Système cohérent défini:**
```tsx
// CLAUDE.md project rules
rounded-[10px]  // Boutons/inputs
rounded-[14px]  // Cards
```

**Utilisé partout:**
- Buttons: `rounded-[10px]` ✅
- Cards/Modals: `rounded-[14px]` ✅
- Icons containers: `rounded-[8px]`, `rounded-[10px]` ✅
- Full circles: `rounded-full` ✅

**Bon:** Scale implicite (8, 10, 14, full).

### Amélioration Possible

**Manquant:** Variables R# type dimensional-drawing:
```css
/* DEVRAIT AVOIR */
--R1-container: 14px;    /* Cards, modals */
--R2-control: 10px;      /* Buttons, inputs */
--R3-inner: 8px;         /* Icon containers */
--R4-pill: 9999px;       /* Pills, full rounded */

/* Derived */
--R-inner: calc(R1 - border - padding); /* R2 = 14 - 1 - 4 = 9 → 10 arrondi */
```

**Impact:** Permet de maintenir cohérence mathématique entre radius externes/internes.

---

## 7. Spacing (S#) — **N/A**

**Non audité:** Le skill dimensional-drawing se concentre sur **depth visuelle** (shadows, z-index, perspective).

Spacing grid serait audité par un autre skill (ex: `design-system`, `taste-skill`).

---

## Recommandations Par Priorité

### 🔴 Critique (Impact Majeur)

#### R1. Définir échelle z-index nommée

**Fichier:** `src/app/globals.css`

```css
@theme inline {
  /* ... existing ... */
  
  /* SPATIAL Z-INDEX SCALE */
  --z-base: 0;
  --z-content: 1;
  --z-elevated: 10;
  --z-sticky: 20;
  --z-dropdown: 30;
  --z-modal-backdrop: 40;
  --z-modal: 50;
  --z-toast: 60;
  --z-tooltip: 70;
}
```

**Puis remplacer:**
```tsx
// ❌ Avant
className="z-[50]"

// ✅ Après
className="z-modal"
```

**Impact:** Élimine conflits, rend stack spatial compréhensible.

---

#### R2. Créer système shadow variables E# (Envelope)

**Fichier:** `src/app/globals.css`

```css
:root {
  /* ... existing ... */
  
  /* SHADOW DEPTH SYSTEM (Apple pattern) */
  --shadow-e1: 0 2px 8px rgba(0, 0, 0, 0.05);    /* Niveau 1: Subtle lift */
  --shadow-e2: 0 8px 24px rgba(0, 0, 0, 0.12);   /* Niveau 2: Cards hover */
  --shadow-e3: 0 16px 40px rgba(0, 0, 0, 0.18);  /* Niveau 3: Modals */
  --shadow-e4: 0 24px 56px rgba(0, 0, 0, 0.25);  /* Niveau 4: Mega menus */
}

.dark {
  --shadow-e1: 0 2px 8px rgba(0, 0, 0, 0.3);
  --shadow-e2: 0 8px 24px rgba(0, 0, 0, 0.4);
  --shadow-e3: 0 16px 40px rgba(0, 0, 0, 0.5);
  --shadow-e4: 0 24px 56px rgba(0, 0, 0, 0.6);
}

@theme inline {
  --shadow-e1: var(--shadow-e1);
  --shadow-e2: var(--shadow-e2);
  --shadow-e3: var(--shadow-e3);
  --shadow-e4: var(--shadow-e4);
}
```

**Puis remplacer:**
```tsx
// ❌ Avant (incohérent)
className="shadow-xl"
className="hover:shadow-2xl"

// ✅ Après (sémantique spatiale)
className="shadow-e2"
className="hover:shadow-e3 hover:-translate-y-1"
```

---

### ⚠️ Important (Impact Moyen)

#### R3. Fixer direction glass gradient

**Fichier:** `src/app/globals.css` ligne 168

```css
/* ❌ AVANT (diagonal incohérent avec lumière top) */
.glass-ios {
  background: linear-gradient(160deg, 
    rgba(255,255,255,.16), 
    rgba(255,255,255,.04) 40%, 
    rgba(255,255,255,.07)
  );
}

/* ✅ APRÈS (vertical, cohérent avec lumière zénithale) */
.glass-ios {
  background: linear-gradient(180deg, 
    rgba(255,255,255,.16) 0%, 
    rgba(255,255,255,.04) 50%, 
    rgba(255,255,255,.07) 100%
  );
}
```

**Impact:** Cohérence visuelle avec source lumière top.

---

#### R4. Ajouter variables radius R#

**Fichier:** `src/app/globals.css`

```css
:root {
  /* ... existing ... */
  
  /* RADIUS SYSTEM */
  --r-container: 14px;  /* Cards, modals */
  --r-control: 10px;    /* Buttons, inputs */
  --r-inner: 8px;       /* Icon boxes */
  --r-pill: 9999px;     /* Full rounded */
}

@theme inline {
  --radius-container: var(--r-container);
  --radius-control: var(--r-control);
  --radius-inner: var(--r-inner);
  --radius-pill: var(--r-pill);
}
```

**Puis créer utilities Tailwind:**
```js
// tailwind.config.ts
{
  theme: {
    extend: {
      borderRadius: {
        'container': 'var(--radius-container)',
        'control': 'var(--radius-control)',
        'inner': 'var(--radius-inner)',
      }
    }
  }
}
```

**Usage:**
```tsx
// ✅ Sémantique
<div className="rounded-container" />  // 14px
<button className="rounded-control" /> // 10px
```

---

### 💡 Nice-to-Have (Polissage)

#### R5. Ajouter perspective 3D pour cards hover

**Proof of concept:**

```css
.card-3d {
  perspective: 1200px;
  transform-style: preserve-3d;
}

.card-3d:hover {
  transform: rotateX(2deg) rotateY(-1deg) translateY(-4px);
  transition: transform 0.4s cubic-bezier(0.32, 0.72, 0, 1);
}
```

**Usage limité:** Seulement sur feature showcases, pricing cards. **Pas partout** (trop agressif).

---

#### R6. Créer variables inset depths

**Fichier:** `src/app/globals.css`

```css
:root {
  /* INSET DEPTHS (glass effects) */
  --inset-highlight: inset 0 1px 0 rgba(255, 255, 255, 0.35);
  --inset-glow: inset 0 0 0 1px rgba(255, 255, 255, 0.14);
  --inset-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.1);
}

.dark {
  --inset-highlight: inset 0 1px 0 rgba(255, 255, 255, 0.15);
  --inset-glow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);
  --inset-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.3);
}
```

**Puis:**
```css
.glass-ios {
  box-shadow: 
    0 8px 32px rgba(0,0,0,.25),
    var(--inset-highlight),   /* ✅ Variable */
    var(--inset-glow);        /* ✅ Variable */
}
```

---

## Checklist Mise en Conformité Dimensional-Drawing

### Variables Spatiales

- [ ] **Z-index scale** définie (--z-base, --z-modal, --z-toast...)
- [ ] **Shadow envelopes E#** définis (--shadow-e1 à --shadow-e4)
- [ ] **Radius R#** définis (--r-container, --r-control, --r-inner)
- [ ] **Inset depths** définis (--inset-highlight, --inset-glow)

### Cohérence Lumière

- [ ] Toutes shadows viennent du **haut** (Y > 0)
- [ ] Glass gradients en **180deg** (vertical, pas diagonal)
- [ ] Inset highlights sur **top edge** uniquement
- [ ] Pas de bottom shadows sur éléments "flottants"

### Stack Spatial

- [ ] Remplacer `z-[N]` par `z-{semantic}`
- [ ] Remplacer `shadow-{size}` par `shadow-e{N}`
- [ ] Remplacer `rounded-[Npx]` par `rounded-{semantic}`

### Depth Motion

- [ ] Hover states: `-translate-y` + shadow upgrade cohérents
- [ ] Active states: `scale(0.98)` + shadow downgrade
- [ ] Pas de shadow apparaissant from zero (toujours une base)

---

## Conclusion

ProspectHub a une **excellente base visuelle**, avec des glass effects iOS impeccables et une animation fluide. Cependant, pour atteindre le niveau **dimensional-drawing** (Apple Technical Drawings), il faut:

1. **Passer de Tailwind utilities à un système spatial codifié**
2. **Nommer chaque depth layer** (z-index sémantiques)
3. **Définir envelopes shadow E#** au lieu de tailles arbitraires
4. **Aligner direction lumière** (gradients 180deg, pas 160deg)

**Score actuel: 62/100**  
**Score atteignable avec R1-R4: 85/100** ✅

**Prochaine action:** Implémenter R1 (z-index scale) et R2 (shadow envelopes E#) dans `globals.css`, puis refactor progressif des components.

---

**Signé:** 3D/Depth Design Expert Senior  
**Ref Skill:** `.claude/skills/dimensional-drawing/skills/dimensional-drawing/SKILL.md`
