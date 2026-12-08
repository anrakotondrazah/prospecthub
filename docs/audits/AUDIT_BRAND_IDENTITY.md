# Audit Brand Identity - ProspectHub/urcrm
Date: 2026-12-07

## Identite Actuelle

- **Nom**: urcrm
- **Tagline**: "Our CRM is Your CRM."
- **Concept Logo**: Deux cercles asymetriques enlaces
  - Grand cercle = "our" (plateforme, communaute)
  - Petit cercle = "your" (utilisateur)
- **Valeurs implicites**: Collaboration, personnalisation, simplicite

---

## 1. Logo Usage

### Fichiers disponibles (brand/urcrm-concepts/)

| Fichier | Usage | Present? |
|---------|-------|----------|
| final-symbol.svg | Symbole noir (master) | Oui |
| final-symbol-color.svg | Symbole bleu | Oui |
| final-symbol-white.svg | Fonds sombres | Oui |
| final-symbol-small.svg | Petites tailles (<24px) | Oui |
| final-lockup-horizontal.svg | Logo + texte | Oui |
| final-lockup-vertical.svg | Logo vertical | Oui |

### Implementation dans le code

| Composant | Chemin | Coherent avec guidelines? |
|-----------|--------|---------------------------|
| Logo.tsx | src/components/ui/Logo.tsx | Oui - SVG inline, animation ellipse |
| LogoText | src/components/ui/Logo.tsx | Oui - "ur" violet, "crm" foreground |
| LogoWithText | src/components/ui/Logo.tsx | Oui - Container gradient violet |

### Observations Logo

- Logo SVG inline bien implemente avec animation optionnelle
- Couleurs correctes (#7C3AED pour "ur", foreground pour "crm")
- Container avec gradient `from-[#7C3AED] to-[#6D28D9]`
- Border-radius du container: `rounded-[10px]` - Coherent
- Shadow: `shadow-lg shadow-[#7C3AED]/20` - Coherent

**Score Logo: 95/100** - Implementation excellente

---

## 2. Palette Couleurs

### Tokens definis (globals.css)

| Token CSS | Valeur Light | Valeur Dark | Usage | Coherent? |
|-----------|--------------|-------------|-------|-----------|
| --background | #ffffff | #0D1117 | Fond principal | Oui |
| --foreground | #171717 | #E6EDF3 | Texte principal | Oui |
| --card | #ffffff | #161B22 | Cartes | Oui |
| --muted | #f5f5f5 | #21262D | Fonds subtils | Oui |
| --muted-foreground | #525252 | #8B949E | Texte secondaire | Oui |
| --border | #e5e5e5 | #30363D | Bordures | Oui |
| --ring | #7C3AED | #58A6FF | Focus ring | Attention: Dark mode bleu au lieu de violet |
| --accent-primary | #7C3AED | - | CTA, liens | Oui |
| --accent-primary-hover | #6D28D9 | - | Hover states | Oui |

### Couleurs Brand Guidelines vs Implementation

| Nom Guidelines | HEX Guidelines | Usage Code | Coherent? |
|----------------|----------------|------------|-----------|
| Violet Electric | #7C3AED | Oui - partout | Oui |
| Violet Hover | #6D28D9 | Oui - hover states | Oui |
| Violet Dark | #5B21B6 | Peu utilise | Non - sous-utilise |
| Violet Light | #EDE9FE | bg-[#7C3AED]/10 utilise | Partiellement |
| Violet Glow | #A78BFA | Dark mode accent | Oui |
| Ink | #17191F | Proche de #171717 | Oui |
| Background Dark | #0D1117 | Oui | Oui |

### Couleurs hardcodees detectees

| Couleur | Usage | A unifier? |
|---------|-------|------------|
| #0D0F14 | Text dark (CLAUDE.md) | Proche de #171717 - Unifier |
| #E6EDF3 | Text dark mode | Coherent |
| #E2E4E6 | Borders (design system) | Proche de #e5e5e5 - Unifier |
| #4E525A | Muted text | Proche de #525252 - Unifier |
| #9BA0A6 | Placeholder | Pas de token - Creer |
| #F5F7F9 | Muted bg | Proche de #f5f5f5 - Unifier |
| #147A3A | Success | Coherent |
| #B42318 | Error/Destructive | Coherent |

### Glass Effects

| Token | Light | Dark | Coherent? |
|-------|-------|------|-----------|
| --background-glass | rgba(255,255,255,0.72) | rgba(13,17,23,0.72) | Oui |
| --shadow-glass | 0 4px 16px rgba(0,0,0,0.08) | ...0.4 | Oui |
| --border-glass | rgba(0,0,0,0.08) | rgba(255,255,255,0.12) | Oui |

**Score Couleurs: 78/100** - Bonnes bases mais fragmentation des tokens hardcodes

---

## 3. Typographie

### Polices chargees (layout.tsx)

| Police | Variable | Weight | Usage |
|--------|----------|--------|-------|
| Geist | --font-geist-sans | Default | Police principale (defaut) |
| Geist Mono | --font-geist-mono | Default | Code |
| Inter | --font-inter | 100-900 | Option display |
| Roboto | --font-roboto | 400,500,700 | Option display |
| Open Sans | --font-open-sans | Default | Option display |
| Lato | --font-lato | 400,700 | Option display |
| Poppins | --font-poppins | 400-700 | Option display |
| Montserrat | --font-montserrat | Default | Option display |
| Source Sans 3 | --font-source-sans | Default | Option display |

### Hierarchie typographique

| Role | Taille | Weight | Usage actuel |
|------|--------|--------|--------------|
| H1 | 36px-48px | Bold (font-bold) | text-[36px] sm:text-[48px] |
| H2 | 20px-24px | Semibold | text-xl, text-2xl font-semibold |
| H3 | 16px-18px | Semibold | text-lg font-semibold |
| Body | 14px | Regular | text-sm |
| Caption | 12px-13px | Regular | text-xs |
| Logotype | - | 600 | font-semibold tracking-tight |

### Classes utilitaires definies (globals.css)

```css
.font-inter, .font-geist, .font-roboto, .font-open-sans,
.font-lato, .font-poppins, .font-montserrat, .font-source-sans-pro
```

**Score Typographie: 85/100** - Bonne implementation, tracking/line-height coherents

---

## 4. Tone of Voice

### Analyse du copy actuel

| Element | Style actuel | Recommandation |
|---------|--------------|----------------|
| Tagline | "Our CRM is Your CRM." | Excellent - personnel, inclusif |
| CTA buttons | "Creer", "Ajouter", "Enregistrer" | Bon - action directe |
| Empty states | Descriptif technique | A humaniser |
| Error messages | Technique | A simplifier |
| Tooltips | Variable | A uniformiser |

### Caracteristiques du tone

- **Registre**: Professionnel mais accessible
- **Personne**: Mix tu/vous selon contexte
- **Longueur**: Concis
- **Emotionnel**: Neutre, peu engageant

### Recommandations Tone of Voice

1. **Plus conversationnel**: "Pas encore de contacts? Importez-les en un clic."
2. **Encourageant**: Messages positifs apres actions
3. **Coherent**: Choisir tu OU vous, pas les deux
4. **Humain**: Reduire jargon technique dans UI

**Score Tone of Voice: 65/100** - Fonctionnel mais peu distinctif

---

## 5. Mascottes/Imagery

### Inventaire des mascottes (Mascot.tsx)

| Type | URL Cloudinary | Page/Section |
|------|----------------|--------------|
| features | Max_a_en_te_ref... | /features |
| pricing | Max_a_voici...j_4 | /pricing |
| docs | Max_a_voici...j_6 | /docs |
| help | Max_a_voici...j_5 | /help |
| faq | Max_a_voici...j_1 | /faq |
| contact | Max_a_voici...j_2 | /contact |
| about | Max_a_voici...j_3 | /about |
| careers | Gemini...40p9kk | /careers |
| changelog | Max_a_voici...j_7 | /changelog |
| status | Max_a_par_contre | /status |
| legal | Gemini...rvxepm | /legal |
| privacy | Max_a_voici...j_11 | /privacy |
| cookies | Max_a_voici...j_10 | /cookies |
| security | Max_a_voici...j_9 | /security |
| accessibility | Max_a_voici...j_13 | /accessibility |
| newsletter | Max_a_voici...j_ph | Newsletter CTA |
| demo | Max_a_voici...j_12 | /demo |
| support | Gemini...jppnsf | /support |
| callcenter | Gemini...yiwb5v | Section services |
| secretariat | Gemini...4s6ul3 | Section services |
| dev | Gemini...oh4y7z | /api, /developers |
| ai | Max...transparent | /ai |
| blog | Max...transparent | /blog |
| guides | Max...transparent | /guides |
| partners | Gemini...dwknfo | /partners |
| press | Max...transparent | /press |
| webinars | Max...transparent | /webinars |

**Total: 27 mascottes**

### Tailles disponibles

| Size | Dimensions | Usage |
|------|------------|-------|
| sm | 80x80 | Icones inline |
| md | 120x120 | Cartes |
| lg | 160x160 | Sections standard |
| xl | 200x200 | Hero secondaire |
| 2xl | 280x280 | Features principales |
| uniform | 240x240 (responsive) | Recommande pour coherence |

### Style des mascottes

- **Source**: Mix Gemini + Max (2 styles differents)
- **Format**: WebP, fond transparent
- **Resolution**: 1024x1024 origine
- **Style**: Illustrations 3D/cartoon, colorees

### Problemes detectes

1. **Incoherence stylistique**: Mix de 2 generateurs IA differents
2. **Pas de mascotte unique**: Plusieurs personnages differents
3. **Noms non descriptifs**: URLs Cloudinary peu lisibles
4. **Pas de personnage principal**: Difficile a identifier comme marque

**Score Mascottes: 60/100** - Quantite suffisante mais manque d'unite

---

## 6. Spacing System

### Analyse des espacements

| Token/Valeur | Usage detecte | 8px grid? |
|--------------|---------------|-----------|
| gap-2 (8px) | Espacement inline | Oui |
| gap-3 (12px) | Espacement elements | Non (1.5x) |
| gap-4 (16px) | Espacement sections | Oui |
| gap-6 (24px) | Espacement majeur | Oui |
| gap-8 (32px) | Espacement sections | Oui |
| p-4 (16px) | Padding cartes | Oui |
| p-5 (20px) | Padding special | Non (2.5x) |
| p-6 (24px) | Padding large | Oui |
| p-12 (48px) | Padding empty states | Oui |
| py-2.5 (10px) | Padding inputs | Non |
| px-4 (16px) | Padding horizontal | Oui |

### Conformite grid 8px

- **Conforme**: gap-2, gap-4, gap-6, gap-8, p-4, p-6, p-12, px-4
- **Non conforme**: gap-3, p-5, py-2.5, h-[42px]

**Score Spacing: 75/100** - Majoritairement conforme mais quelques exceptions

---

## 7. Border Radius

### Rayons definis (CLAUDE.md)

| Element | Rayon attendu | Implementation |
|---------|---------------|----------------|
| Boutons/Inputs | rounded-[10px] | Majoritairement OK |
| Cards | rounded-[14px] | Majoritairement OK |
| Modals | rounded-[14px] | OK |
| Badges | rounded | Variable - A unifier |
| Avatars | rounded-full | OK |

### Anomalies detectees

| Fichier | Probleme |
|---------|----------|
| organization/general/page.tsx | Inputs sans rounded-[10px] |
| organization/branding/page.tsx | Inputs sans rounded-[10px] |
| integrations/api-keys/page.tsx | Inputs modals sans rounded-[10px] |
| data-management/import/page.tsx | Cards avec rounded-lg |

### Rayons supplementaires utilises

| Rayon | Usage |
|-------|-------|
| rounded-[8px] | Icones containers internes |
| rounded-[12px] | Tab bar |
| rounded-full | Avatars, badges, pills |

**Score Border Radius: 82/100** - Bonne base mais quelques incoherences

---

## 8. Animation System

### Animations definies (globals.css)

| Animation | Duree | Easing | Usage |
|-----------|-------|--------|-------|
| slide-down | 0.6s | cubic-bezier | Apparition dropdown |
| slide-up | 0.6s | cubic-bezier | Apparition bottom |
| fade-in | 0.3s | ease-out | Transitions |
| scale-in | 0.2s | ease-out | Popups |
| urcrm-ellipse | 8s | ease-in-out | Logo orbite |
| pulse-subtle | 2s | cubic-bezier | Status online |
| shimmer | 1.5s | ease-in-out | Loading |

### Animation logo urcrm

- Ellipse orbitale en 8 horizontal
- 3 vitesses: slow (12s), medium (8s), fast (5s)
- Respecte prefers-reduced-motion

### Hover effects

| Classe | Effet |
|--------|-------|
| hover-lift | translateY(-2px) + shadow |
| active:scale-[0.98] | Press feedback |

**Score Animations: 90/100** - System coherent et accessible

---

## 9. Glass Design (iOS Style)

### Classes glass definies

| Classe | Blur | Saturation | Usage |
|--------|------|------------|-------|
| .glass-bg | 12px | - | Arriere-plans |
| .glass-ios | 24px | 180% | Cards principales |
| .glass-ios-menu | 32px | 180% | Dropdowns, menus |

### Adaptation mobile

- Mobile: blur reduit a 16px/24px
- prefers-reduced-motion: blur desactive

**Score Glass Design: 88/100** - Implementation soignee

---

## 10. Design Tokens a Unifier

### Priorite Haute (Impact UX)

1. **Couleur texte**: #0D0F14 vs #171717 -> Choisir UN token
2. **Couleur bordure**: #E2E4E6 vs #e5e5e5 -> Unifier en token
3. **Couleur muted**: #4E525A vs #525252 -> Unifier
4. **Couleur placeholder**: #9BA0A6 -> Creer token --placeholder
5. **Ring dark mode**: #58A6FF -> Changer en #A78BFA (violet)

### Priorite Moyenne (Coherence)

6. **Background muted**: #F5F7F9 vs #f5f5f5 -> Unifier
7. **Spacing py-2.5**: Remplacer par py-2 ou py-3
8. **Height h-[42px]**: Remplacer par h-10 ou h-11
9. **Radius badges**: Standardiser en rounded-full ou rounded-[10px]

### Priorite Basse (Nice to have)

10. **Violet Dark #5B21B6**: Integrer pour plus de profondeur
11. **Violet Light token**: Creer --violet-light: #EDE9FE

---

## 11. Score Global Brand Coherence

| Categorie | Score | Poids | Pondere |
|-----------|-------|-------|---------|
| Logo | 95/100 | 15% | 14.25 |
| Couleurs | 78/100 | 20% | 15.60 |
| Typographie | 85/100 | 15% | 12.75 |
| Tone of Voice | 65/100 | 10% | 6.50 |
| Mascottes | 60/100 | 10% | 6.00 |
| Spacing | 75/100 | 10% | 7.50 |
| Border Radius | 82/100 | 10% | 8.20 |
| Animations | 90/100 | 5% | 4.50 |
| Glass Design | 88/100 | 5% | 4.40 |

## **SCORE FINAL: 79.7/100**

---

## 12. Recommandations Prioritaires

### Court terme (Sprint actuel)

1. Creer tokens CSS pour toutes les couleurs hardcodees
2. Fixer le ring dark mode (#58A6FF -> #A78BFA)
3. Corriger les inputs/cards non conformes aux radius

### Moyen terme (1-2 sprints)

4. Unifier le style des mascottes (un seul generateur)
5. Definir un tone of voice guide
6. Refactoriser les spacings non-conformes au grid 8px

### Long terme

7. Creer un personnage mascotte unique et reconnaissable
8. Documenter le design system dans Storybook
9. Creer un brand book complet avec do's/don'ts

---

## 13. Fichiers de Reference

- Brand Guidelines: `brand/urcrm-concepts/BRAND_GUIDELINES_URCRM.md`
- CSS Global: `src/app/globals.css`
- Composant Logo: `src/components/ui/Logo.tsx`
- Composant Mascot: `src/components/ui/Mascot.tsx`
- Composant Button: `src/components/ui/button.tsx`
- Layout Principal: `src/app/layout.tsx`

---

*Audit realise le 2026-12-07 par Brand Identity Expert*
