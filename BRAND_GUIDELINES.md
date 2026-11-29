# ProspectHub - Plaquette de Marque

## 1. Identite

| Element | Valeur |
|---------|--------|
| **Nom** | ProspectHub |
| **Tagline** | CRM B2B |
| **Description** | Plateforme CRM B2B pour gerer vos prospects, contacts et opportunites commerciales |
| **Package** | `prospecthub` v0.1.0 |

---

## 2. Logo

### Etat actuel
- **Logo personnalise**: Icone SVG inline (pas de fichier dedie)
- **Favicon**: `src/app/favicon.ico` (favicon Next.js par defaut)
- **Assets disponibles**: Aucun logo SVG/PNG personnalise

### Icone ProspectHub (inline SVG)

```svg
<svg width="18" height="18" viewBox="0 0 24 24" fill="none">
  <path d="M12 2L2 7l10 5 10-5-10-5z" fill="#fff" />
  <path d="M2 17l10 5 10-5" stroke="#fff" strokeWidth="2" />
  <path d="M2 12l10 5 10-5" stroke="#fff" strokeWidth="2" />
</svg>
```

### Conteneur Logo

| Element | Valeur |
|---------|--------|
| Background | Gradient `from-[#0066FF] to-[#0052CC]` |
| Alternative | `#17191F` (landing page) |
| Border-radius | `12px` (rounded-xl) |
| Taille Sidebar | 36x36px |
| Taille Landing | 40x40px |

### Specifications recommandees
| Element | Specification |
|---------|--------------|
| Dimensions | 200x200px minimum |
| Formats | SVG (prioritaire), PNG |
| Fond | Transparent |
| Stockage | Bucket Supabase `documents/{org_id}/logo_*.{ext}` |

### A creer
- [ ] Logo principal (couleur)
- [ ] Logo monochrome (blanc sur fond sombre)
- [ ] Logo monochrome (noir sur fond clair)
- [ ] Icone app (favicon 32x32, 180x180)
- [ ] Logo horizontal (avec texte)
- [ ] Logo carre (sans texte)

---

## 3. Palette de Couleurs

### Couleurs Principales (Parametrables par organisation)

| Role | Hex | RGB | Usage |
|------|-----|-----|-------|
| **Primary** | `#0066FF` | rgb(0, 102, 255) | Boutons principaux, liens, actions |
| **Secondary** | `#17191F` | rgb(23, 25, 31) | Texte, fond secondaire |
| **Accent** | `#16A34A` | rgb(22, 163, 74) | Badges succes, notifications positives |

### Palette Systeme (Mode Clair)

| Token | Hex | Usage |
|-------|-----|-------|
| `--background` | `#FFFFFF` | Fond principal |
| `--foreground` | `#171717` | Texte principal |
| `--card` | `#FFFFFF` | Cartes, modales |
| `--card-foreground` | `#171717` | Texte sur cartes |
| `--muted` | `#F5F5F5` | Fond muted, tabs inactifs |
| `--muted-foreground` | `#525252` | Texte secondaire |
| `--border` | `#E5E5E5` | Bordures |
| `--input` | `#E5E5E5` | Champs de saisie |
| `--ring` | `#0066FF` | Focus ring |

### Palette Systeme (Mode Sombre)

| Token | Hex | Usage |
|-------|-----|-------|
| `--background` | `#0D1117` | Fond principal |
| `--foreground` | `#E6EDF3` | Texte principal |
| `--card` | `#161B22` | Cartes, modales |
| `--card-foreground` | `#E6EDF3` | Texte sur cartes |
| `--muted` | `#21262D` | Fond muted |
| `--muted-foreground` | `#8B949E` | Texte secondaire |
| `--border` | `#30363D` | Bordures |
| `--input` | `#30363D` | Champs de saisie |
| `--ring` | `#58A6FF` | Focus ring (bleu plus clair) |
| `--accent` | `#58A6FF` | Accent mode sombre |

### Effet Glass (Glassmorphism)

| Token | Valeur | Usage |
|-------|--------|-------|
| `--background-glass` | `rgba(255, 255, 255, 0.72)` | Fond glass clair |
| `--background-glass-hover` | `rgba(255, 255, 255, 0.85)` | Fond glass hover |
| `--shadow-glass` | `0 4px 16px rgba(0, 0, 0, 0.08)` | Ombre glass |
| `--shadow-glass-sm` | `0 2px 8px rgba(0, 0, 0, 0.05)` | Ombre glass petite |
| `--border-glass` | `rgba(0, 0, 0, 0.08)` | Bordure glass |
| `--accent-primary` | `#0066FF` | Accent principal |
| `--accent-primary-hover` | `#0052CC` | Accent hover |

### Mode Sombre Glass

| Token | Valeur |
|-------|--------|
| `--background-glass` | `rgba(13, 17, 23, 0.72)` |
| `--background-glass-hover` | `rgba(13, 17, 23, 0.85)` |
| `--shadow-glass` | `0 4px 16px rgba(0, 0, 0, 0.4)` |
| `--shadow-glass-sm` | `0 2px 8px rgba(0, 0, 0, 0.3)` |
| `--border-glass` | `rgba(255, 255, 255, 0.12)` |

### Couleurs Semantiques (Variants)

| Variant | Background | Texte | Usage |
|---------|-----------|-------|-------|
| **Default** | `#17191F` / `#58A6FF` (dark) | Blanc | Avatars par defaut |
| **Primary** | `#0066FF` | Blanc | Actions principales |
| **Secondary** | `#F5F7F9` / `#21262D` (dark) | `#4E525A` / `#8B949E` | Actions secondaires |
| **Success** | `#16A34A` | Blanc | Validation, online |
| **Warning** | `#E65100` | Blanc | Alertes, away |
| **Error** | `#B42318` | Blanc | Erreurs, busy, DND |

### Couleurs de Statut Presence

| Statut | Couleur | Animation |
|--------|---------|-----------|
| Online | `#16A34A` | Pulse subtil |
| Busy | `#B42318` | Aucune |
| Away | `#E65100` | Aucune |
| Offline | `#9BA0A6` / `#484F58` (dark) | Aucune |
| Do Not Disturb | `#B42318` | Aucune |
| Recording | `#B42318` | Blink |
| Typing | `#0066FF` | Dots |
| In Call | `#16A34A` | Pulse subtil |

---

## 4. Typographie

### Polices Principales

| Usage | Police | Fallback |
|-------|--------|----------|
| **Sans-serif** | Geist | Arial, Helvetica, sans-serif |
| **Monospace** | Geist Mono | monospace |

### Polices Configurables (Brand Settings)

| Police | Label |
|--------|-------|
| Inter | Par defaut |
| Roboto | Alternative |
| Open Sans | Alternative |
| Lato | Alternative |
| Poppins | Alternative |

### Variables CSS

```css
--font-sans: var(--font-geist-sans);
--font-mono: var(--font-geist-mono);
```

### Specifications

- **Antialiasing**: Active (`antialiased`)
- **Line height**: Variable selon composant
- **Font weights**: 400, 500, 600, 700

---

## 5. Composants UI

### Bordures

| Element | Radius |
|---------|--------|
| Cards | `14px` (rounded-[14px]) |
| Boutons | `10px-12px` |
| Inputs | `8px-10px` |
| Badges | `full` (pills) |
| Modales | `14px` |
| Tabs | `12px` |

### Ombres

| Niveau | CSS |
|--------|-----|
| **Glass** | `0 4px 16px rgba(0, 0, 0, 0.08)` |
| **Glass SM** | `0 2px 8px rgba(0, 0, 0, 0.05)` |
| **Hover lift** | `0 8px 24px rgba(0, 0, 0, 0.12)` |
| **Tab pill** | `0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.08)` |

### Transitions

| Type | Duree | Easing |
|------|-------|--------|
| **Standard** | `200-300ms` | `ease-out` |
| **Spring (tabs)** | `400-500ms` | `cubic-bezier(0.32, 0.72, 0, 1)` |
| **Scale** | `200ms` | `ease-out` |

---

## 6. Icones

### Bibliotheque

- **Principale**: Lucide React (`lucide-react`)
- **Style**: Outlined, stroke-width 1.5-2

### Tailles par Avatar

| Taille Avatar | Taille Icone |
|---------------|-------------|
| 2xs (20px) | 10px |
| xs (24px) | 12px |
| sm (32px) | 16px |
| md (40px) | 20px |
| lg (48px) | 24px |
| xl (56px) | 28px |
| 2xl (64px) | 32px |

---

## 7. Responsive

### Breakpoints

| Nom | Valeur |
|-----|--------|
| sm | 640px |
| md | 768px |
| lg | 1024px |
| xl | 1280px |
| 2xl | 1536px |

---

## 8. Accessibilite

### Focus States

```css
.focus-ring:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Contraste

- Texte sur fond clair: minimum 4.5:1
- Texte sur fond sombre: minimum 4.5:1
- Icones: minimum 3:1

---

## 9. Fichiers Source

| Fichier | Description |
|---------|-------------|
| `src/app/globals.css` | Variables CSS, animations, utilitaires |
| `src/app/layout.tsx` | Metadata, fonts |
| `src/app/(app)/settings/brand/page.tsx` | Interface de personnalisation marque |
| `src/components/ui/Avatar.tsx` | Systeme d'avatars et statuts |

---

## 10. Design Tokens (Systeme Yu Studio)

Fichier: `00_REFERENCES/prospecthub-templates/assets/css/design-tokens.css`

### Neutrals

| Token | Valeur HEX |
|-------|------------|
| `--color-neutral-0` | `#FFFFFF` |
| `--color-neutral-50` | `#F5F7F9` |
| `--color-neutral-100` | `#EFF1F3` |
| `--color-neutral-200` | `#E2E4E6` |
| `--color-neutral-350` | `#D2D5D9` |
| `--color-neutral-400` | `#9BA0A6` |
| `--color-neutral-600` | `#4E525A` |
| `--color-neutral-700` | `#3B3F4B` |
| `--color-neutral-850` | `#1B1E28` |
| `--color-neutral-900` | `#0D0F14` |
| `--color-neutral-1000` | `#1A1D25` |

### Ink (Primary)

| Token | Valeur HEX |
|-------|------------|
| `--color-ink-900` | `#17191F` |
| `--color-ink-800` | `#262A32` |

### Couleurs Semantiques

| Token | Valeur HEX | Usage |
|-------|------------|-------|
| `--color-red-50` | `#FDE8E5` | Error bg |
| `--color-red-700` | `#B42318` | Error text |
| `--color-amber-50` | `#FBF0DA` | Warning bg |
| `--color-amber-700` | `#A66A08` | Warning text |
| `--color-lime-50` | `#ECF5DA` | Good bg |
| `--color-lime-700` | `#457F19` | Good text |
| `--color-green-50` | `#E2F4E6` | Success bg |
| `--color-green-400` | `#07B93B` | Success accent |
| `--color-green-700` | `#147A3A` | Success text |
| `--color-blue-50` | `#E8F4FD` | Info bg |
| `--color-blue-700` | `#1D4ED8` | Info text |

### Tailles de Texte

| Token | Taille |
|-------|--------|
| `--text-xs` | 12px |
| `--text-sm` | 13px |
| `--text-base` | 14px |
| `--text-lg` | 16px |
| `--text-xl` | 18px |
| `--text-2xl` | 23.5px |
| `--text-3xl` | 31.5px |
| `--text-4xl` | 40px |
| `--text-5xl` | 48px |

### Border Radius

| Token | Valeur |
|-------|--------|
| `--radius-sm` | 6px |
| `--radius-md` | 10px |
| `--radius-lg` | 14px |
| `--radius-xl` | 20px |
| `--radius-full` | 9999px |

### Shadows

| Token | Valeur |
|-------|--------|
| `--shadow-raised` | `0 2px 5px rgba(13,15,20,.08), 0 1px 1px rgba(13,15,20,.05)` |
| `--shadow-floating` | `0 12px 32px -4px rgba(13,15,20,.22), 0 2px 6px rgba(13,15,20,.10)` |
| `--shadow-card` | `0 1px 3px rgba(13,15,20,.06), 0 1px 2px rgba(13,15,20,.04)` |

---

## 11. Variantes Boutons

| Variant | Background | Text | Hover |
|---------|------------|------|-------|
| primary | `#0066FF` | white | `#0052CC` |
| secondary | `white/80` | `#4E525A` | `white/90` |
| outline | transparent | `#4E525A` | `white/50` |
| ghost | transparent | `#4E525A` | `black/[0.04]` |
| link | - | `#0066FF` | underline |
| destructive | `#B42318` | white | `#991B1B` |
| glass | glass-bg | `#17191F` | `white/90` |

---

## 12. Badges et Status

### Variants Badges

| Variant | Background | Text |
|---------|------------|------|
| default | `#F5F7F9` | `#4E525A` |
| success | `#E8F5E9` | `#147A3A` |
| warning | `#FFF3E0` | `#E65100` |
| error | `#FFEBEE` | `#C62828` |
| info | `#E3F2FD` | `#1565C0` |
| neutral | `#F5F5F5` | `#616161` |

### Status Leads

| Status | Background | Text |
|--------|------------|------|
| new | `#E8F5E9` | `#147A3A` |
| qualified | `#E3F2FD` | `#1565C0` |
| hot | `#FFF3E0` | `#E65100` |
| converted | `#E8F5E9` | `#147A3A` |

### Score Tiers

| Tier | Background | Text |
|------|------------|------|
| hot | `#FFEBEE` | `#C62828` |
| warm | `#FFF3E0` | `#E65100` |
| cold | `#F5F5F5` | `#616161` |

### Badges Pricing

| Plan | Background | Text |
|------|------------|------|
| Free | `#F5F7F9` | `#4E525A` |
| Starter | `#E8F5E9` | `#147A3A` |
| Pro | `#E3F2FD` | `#1565C0` |
| Enterprise | `#FFF3E0` | `#E65100` |

---

## 13. Resume Couleurs Cles

| Nom | HEX | RGB | Usage |
|-----|-----|-----|-------|
| **Bleu ProspectHub** | `#0066FF` | rgb(0, 102, 255) | CTA, liens, accents |
| **Bleu Hover** | `#0052CC` | rgb(0, 82, 204) | Hover states |
| **Bleu Dark Mode** | `#58A6FF` | rgb(88, 166, 255) | Accent dark |
| **Ink (Noir)** | `#17191F` | rgb(23, 25, 31) | Texte, boutons dark |
| **Ink Light** | `#262A32` | rgb(38, 42, 50) | Hover ink |
| **Neutral 900** | `#0D0F14` | rgb(13, 15, 20) | Titres |
| **Neutral 600** | `#4E525A` | rgb(78, 82, 90) | Corps de texte |
| **Neutral 400** | `#9BA0A6` | rgb(155, 160, 166) | Placeholder |
| **Success** | `#147A3A` | rgb(20, 122, 58) | Success text |
| **Success Accent** | `#16A34A` | rgb(22, 163, 74) | Badges succes |
| **Warning** | `#E65100` | rgb(230, 81, 0) | Warning text |
| **Error** | `#B42318` | rgb(180, 35, 24) | Error text |
| **Info** | `#1565C0` | rgb(21, 101, 192) | Info text |

---

## 14. Points d'Amelioration

### Priorite Haute
- [ ] Creer un logo ProspectHub dedie (fichier SVG/PNG)
- [ ] Definir une favicon personnalisee
- [ ] Creer variantes logo (monochrome, horizontal, carre)
- [ ] Exporter le SVG inline vers fichier

### Priorite Moyenne
- [ ] Affiner la palette (plus de nuances intermediaires)
- [ ] Creer illustrations de marque
- [ ] Design system Figma avec tokens exportables

### Priorite Basse
- [ ] Guidelines usage logo (do's and don'ts)
- [ ] Motion guidelines (animations)
- [ ] Voice & Tone guide

---

## 15. Specifications Techniques

### Stack

- **Framework**: Next.js 16
- **CSS**: TailwindCSS 4.3.3
- **Composants**: Custom (pas de librairie externe type shadcn)
- **Fonts**: Google Fonts via `next/font/google`
- **Icons**: Lucide React

### Approche Design

- **Glassmorphism**: Effets glass avec backdrop-blur
- **iOS-like**: Inspirations iOS/SF pour les interactions
- **Dark mode**: Support complet via CSS custom properties
- **Animations**: Subtiles, GPU-accelerated
