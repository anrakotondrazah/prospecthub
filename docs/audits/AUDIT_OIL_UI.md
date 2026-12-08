# Audit Oil-UI ProspectHub
**Date:** 7 décembre 2026  
**Auditeur:** UI Components Architect Senior  
**Skill de référence:** `.claude/skills/oil-ui/`

## Score Global: 58/100

### Répartition des scores

| Catégorie | Score | Détails |
|-----------|-------|---------|
| Cohérence des props | 60/100 | Patterns CVA bien utilisés mais inconsistants entre composants |
| Accessibilité (a11y) | 65/100 | Efforts visibles mais lacunes importantes |
| Réutilisabilité | 55/100 | Trop de logique métier dans composants UI |
| Naming & conventions | 60/100 | Incohérences entre Button/FillButton, AnimatedCheckbox/FillCheckbox |
| Complétude | 50/100 | Nombreux composants standards manquants |

---

## Inventaire des composants (25 fichiers)

### Composants de base
- `button.tsx` - Bouton principal avec CVA variants
- `input.tsx` - Champ texte avec états error/focus
- `label.tsx` - Label simple
- `Badge.tsx` - Badges avec variants (default, success, warning, error, info, neutral)

### Composants interactifs
- `TabBar.tsx` - Tabs avec 3 variants (pill, underline, dot)
- `ColorPicker.tsx` - Sélecteur de couleur avec swatches + HSL sliders
- `ThemeToggle.tsx` - Toggle dark/light mode
- `LanguageSwitcher.tsx`

### Composants de feedback
- `Loader.tsx` - Animation three-body avec styled-jsx
- `BrandLoader.tsx`
- `LogoProgress.tsx`
- `SimpleProgress.tsx`
- `ProgressBar.tsx`
- `SuccessMessage.tsx` - Notifications success (trop spécifique domaine)
- `EmptyState.tsx` - États vides (trop spécifique domaine)
- `Confetti.tsx`

### Composants Avatar
- `Avatar.tsx` - Système complet (528 lignes) avec variants, shapes, status badges, rings, groups

### Composants spécialisés
- `SmartAvatar.tsx`
- `TrustBadge.tsx`
- `VerificationBadge.tsx`
- `Mascot.tsx`
- `Logo.tsx`

### Composants date/time
- `ios-date-picker.tsx`
- `ios-time-picker.tsx`

### Composants complexes (buttons/)
- `buttons/index.tsx` - 7 boutons différents (Logout, Save, Download, Upload, Pay, Fill, Checkboxes)

### Utilitaires
- `PaginationControls.tsx`

---

## Problèmes de cohérence

### 1. Props variants incohérentes

**Button.tsx:**
```ts
variant: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link' | 'destructive' | 'glass'
size: 'sm' | 'md' | 'lg' | 'icon'
```

**Badge.tsx:**
```ts
variant: 'default' | 'success' | 'warning' | 'error' | 'info' | 'neutral'
size: 'sm' | 'md'
```

**TabBar.tsx:**
```ts
variant: 'pill' | 'underline' | 'dot'
```

**Avatar.tsx:**
```ts
size: '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
shape: 'circle' | 'rounded'
variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error'
```

**Problème:** Pas de convention commune. Badge et Avatar partagent success/warning/error mais Button utilise destructive. Les tailles ne sont pas harmonisées (Badge n'a que sm/md, Avatar a 7 tailles).

**Recommandation:**
- Établir un système de variants standard: `primary`, `secondary`, `success`, `warning`, `error`, `info`, `ghost`, `outline`
- Harmoniser les tailles: `xs`, `sm`, `md`, `lg`, `xl` (5 tailles max)
- Documenter dans `DESIGN.md`

### 2. Patterns de composition incohérents

**Button avec CVA (class-variance-authority):**
```ts
const buttonVariants = cva(
  'inline-flex items-center...',
  { variants: {...}, defaultVariants: {...} }
)
```
Bon pattern, réutilisable.

**Badge avec object lookups:**
```ts
const VARIANT_STYLES = {
  default: 'bg-[#F5F7F9] text-[#4E525A]',
  success: 'bg-[#E8F5E9] text-[#147A3A]',
}
```
Pattern plus simple mais moins type-safe.

**Loader avec styled-jsx inline:**
```tsx
<style jsx>{`
  .three-body {
    position: relative;
    ...
  }
`}</style>
```
Incohérent avec le reste qui utilise Tailwind.

**Recommandation:**
- Standardiser sur CVA pour tous les composants avec variants
- Migrer Loader vers Tailwind + CSS Modules ou styled-components si animations complexes requises
- Pas de styled-jsx dans un projet Tailwind

### 3. Duplication de responsabilités

**Button vs buttons/index.tsx:**
- `Button` component avec 7 variants
- `buttons/index.tsx` avec 7 boutons spécialisés (FillButton, SaveButton, LogoutButton...)

**Problème:** FillButton devrait être `<Button variant="fill">`, pas un composant séparé.

**Recommandation:**
- Merger FillButton comme variant de Button
- Garder SaveButton/LogoutButton/PayButton comme compositions de Button (pas des primitives)
- Exemple: `SaveButton = <Button variant="primary" icon={<SaveIcon />} />`

---

## Problèmes d'accessibilité

### Lacunes critiques

1. **Button avec isLoading:**
```tsx
{isLoading && (
  <svg className="h-4 w-4 animate-spin">
```
Manque `role="status"` et `aria-live="polite"` sur le spinner.

**Fix:**
```tsx
{isLoading && (
  <span role="status" aria-live="polite" className="sr-only">Chargement...</span>
  <svg aria-hidden="true" className="h-4 w-4 animate-spin">
```

2. **TabBar labels sans aria-label:**
```tsx
<label htmlFor={`tab-ul-${tab.id}`} className="...">
  {tab.icon}
  <span>{tab.label}</span>
</label>
```
Si l'icon est décoratif, il devrait avoir `aria-hidden="true"`.

3. **ColorPicker trigger:**
```tsx
<button onClick={() => setIsOpen(!isOpen)}>
  <Pipette className="w-4 h-4" aria-hidden="true" />
</button>
```
Bouton icon-only sans aria-label.

**Fix:**
```tsx
<button 
  onClick={() => setIsOpen(!isOpen)}
  aria-label="Ouvrir le sélecteur de couleur"
  aria-expanded={isOpen}
>
```

4. **EmptyState SVG icons:**
Tous les SVG inline manquent `aria-hidden="true"`.

5. **FillCheckbox:**
```tsx
<input type="checkbox" className="absolute left-[50px] invisible peer" />
```
Manque `aria-label` ou `aria-labelledby`.

### Points positifs

- `Loader.tsx`: `role="status"` sur PageLoader
- `ThemeToggle`: bon `aria-label` dynamique
- Plusieurs composants utilisent `forwardRef` correctement

**Recommandation:**
- Audit a11y systématique avec axe-core
- Ajouter tests Playwright avec accessibility checks
- Documenter les patterns a11y dans `DESIGN.md`

---

## Problèmes de réutilisabilité

### Logique métier dans composants UI

**EmptyState.tsx:**
```ts
type: 'pipeline' | 'inbox' | 'leads' | 'tasks' | 'lists'
```
Types spécifiques au domaine CRM hardcodés dans le composant.

**Problème:** EmptyState ne devrait pas connaître "pipeline" ou "inbox".

**Fix recommandé:**
```tsx
interface EmptyStateProps {
  icon: React.ReactNode
  title: string
  description: string
  action?: { label: string; href: string; onClick?: () => void }
}
```

**SuccessMessage.tsx:**
```ts
type SuccessMessageType = 'lead_revealed' | 'first_email' | 'deal_won' | ...
```
Même problème. Le composant UI ne devrait pas connaître ces concepts métier.

**Fix recommandé:**
```tsx
interface SuccessMessageProps {
  variant?: 'success' | 'info' | 'warning' | 'error'
  title: string
  description?: string
  icon?: React.ReactNode
}
```
La logique métier (quel message pour quel événement) reste dans les pages/features.

### Patterns mixtes

**Loader.tsx utilise styled-jsx** alors que tout le reste utilise **Tailwind CSS**.

**TabBar calcule pillStyle** dans le composant au lieu d'utiliser CSS `:has()` ou classes conditionnelles Tailwind.

**Recommandation:**
- Extraire EmptyState et SuccessMessage vers `src/components/features/` ou `src/components/domain/`
- Créer des composants UI génériques (`Alert`, `Toast`, `EmptyState`) dans `src/components/ui/`
- Standardiser sur Tailwind + CSS Variables pour animations complexes

---

## Composants manquants

Comparé aux design systems standards (shadcn/ui, Radix UI, Chakra UI):

### Priorité haute
- [ ] **Select / Dropdown** - Critique pour forms
- [ ] **Textarea** - Forms
- [ ] **Radio** - Forms
- [ ] **Switch** - Alternative à checkbox
- [ ] **Tooltip** - DownloadButton a un tooltip inline, mais pas réutilisable
- [ ] **Modal / Dialog** - Navigation/confirmations
- [ ] **Alert** - Remplace SuccessMessage trop spécifique
- [ ] **Card** - Layouts

### Priorité moyenne
- [ ] **Popover** - Menus contextuels
- [ ] **Table** - Affichage données
- [ ] **Accordion** - FAQ, navigation
- [ ] **Tabs** - TabBar existe mais limité
- [ ] **Breadcrumb** - Navigation
- [ ] **Skeleton** - Loading states

### Priorité basse
- [ ] **Command** - Command palette
- [ ] **Context Menu** - Right-click menus
- [ ] **Menubar** - App-level navigation
- [ ] **Slider** - ColorPicker a des range inputs mais pas de Slider générique
- [ ] **ScrollArea** - Scroll personnalisé
- [ ] **Separator** - Dividers

**Recommandation:**
- Implémenter Select, Textarea, Radio, Switch, Tooltip en priorité
- Utiliser shadcn/ui comme référence (compatible Tailwind + Radix UI)
- Documenter chaque nouveau composant dans Storybook ou équivalent

---

## Naming & conventions

### Incohérences

1. **Button vs FillButton vs SaveButton:**
   - `Button` = composant de base
   - `FillButton` = devrait être `<Button variant="fill">`
   - `SaveButton` = composition OK, mais pourquoi pas `<Button variant="primary" icon={<Save />}>`?

2. **AnimatedCheckbox vs FillCheckbox:**
   - Devraient être variants d'un composant `Checkbox`
   - `<Checkbox variant="animated" />` ou `<Checkbox variant="fill" />`

3. **Loader vs BrandLoader vs LogoProgress:**
   - Confusion entre generic (Loader) et domain-specific (BrandLoader)
   - Devrait être `<Loader variant="brand" />` ou `<Loader variant="logo" />`

4. **Exports incohérents:**
   - `button.tsx` exporte `Button` (PascalCase)
   - `buttons/index.tsx` exporte 7 boutons (pluriel)
   - Devrait être `button.tsx` pour le base, `button-variants.tsx` pour les spécialisés

**Recommandation:**
- Composants de base: PascalCase, singular (`Button`, `Input`, `Badge`)
- Variants: via props, pas de nouveaux composants
- Compositions: préfixe descriptif (`SaveButton` OK si c'est vraiment une composition)
- Documenter dans `CONTRIBUTING.md`

---

## Problèmes design system

### Pas de DESIGN.md

Le projet n'a pas de fichier `DESIGN.md` à la racine. Oil-ui recommande de documenter:
- Direction visuelle ("north star")
- Tokens de couleurs
- Typographie
- Spacing/grid
- Border radius
- Shadows
- Animations

### Couleurs hardcodées

**Partout dans les composants:**
```tsx
bg-[#7C3AED] text-white hover:bg-[#6D28D9]
text-[#0D0F14] dark:text-[#E6EDF3]
border-[#E2E4E6] dark:border-[#30363D]
```

**Problème:** Magic values répétés. Changement de brand = find/replace dans 25+ fichiers.

**Fix recommandé:**
Créer `src/styles/tokens.css`:
```css
:root {
  --color-primary: #7C3AED;
  --color-primary-hover: #6D28D9;
  --color-text: #0D0F14;
  --color-text-muted: #4E525A;
  --color-border: #E2E4E6;
  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 18px;
}

.dark {
  --color-text: #E6EDF3;
  --color-border: #30363D;
}
```

Puis dans Tailwind config:
```js
theme: {
  extend: {
    colors: {
      primary: 'var(--color-primary)',
      'primary-hover': 'var(--color-primary-hover)',
    },
    borderRadius: {
      sm: 'var(--radius-sm)',
      md: 'var(--radius-md)',
    }
  }
}
```

Usage dans composants:
```tsx
className="bg-primary hover:bg-primary-hover rounded-sm"
```

### Border radius incohérent

**Actuellement:**
- Boutons/inputs: `rounded-[10px]`
- Cards: `rounded-[14px]`
- Avatar circles: `rounded-full`
- TabBar pills: `rounded-[10px]`
- ColorPicker swatches: `rounded-[10px]`

**Problème:** Mélange de valeurs exactes (10px, 14px) et tokens Tailwind (full).

**Recommandation:**
```css
--radius-xs: 6px;
--radius-sm: 10px;  /* inputs, petits boutons */
--radius-md: 14px;  /* cards, containers */
--radius-lg: 18px;  /* modals, large cards */
--radius-xl: 24px;
--radius-full: 9999px;
```

---

## Recommandations prioritaires

### Court terme (Sprint actuel)

1. **Créer DESIGN.md**
   - Direction visuelle du CRM
   - Tokens de couleurs/spacing/radius
   - Guidelines a11y

2. **Fixer a11y critiques**
   - Button isLoading: ajouter role="status"
   - ColorPicker: aria-label sur trigger
   - EmptyState SVG: aria-hidden="true"
   - FillCheckbox: aria-label

3. **Migrer vers CSS Variables**
   - Créer `tokens.css`
   - Remplacer hardcoded colors (au moins primary/text/border)
   - Update Tailwind config

### Moyen terme (1-2 sprints)

4. **Harmoniser variants**
   - Merger FillButton dans Button
   - Créer Checkbox avec variants (animated, fill)
   - Standardiser sizes (xs, sm, md, lg, xl)

5. **Implémenter composants manquants prioritaires**
   - Select
   - Textarea
   - Radio
   - Switch
   - Tooltip (extraire de DownloadButton)

6. **Refactorer composants domaine**
   - Extraire EmptyState config vers features/
   - Extraire SuccessMessage config vers features/
   - Créer Alert/Toast génériques

### Long terme (3+ sprints)

7. **Storybook/Documentation**
   - Setup Storybook
   - Documenter chaque composant avec exemples
   - Automated visual regression tests

8. **Automated testing**
   - Unit tests (Vitest + Testing Library)
   - A11y tests (axe-core)
   - Visual regression (Chromatic ou Percy)

9. **Migration styled-jsx**
   - Remplacer Loader.tsx styled-jsx par Tailwind + CSS Modules
   - Ou migrer vers @emotion/styled si animations complexes

---

## Conclusion

Le design system de ProspectHub montre des **bases solides** (CVA, forwardRef, dark mode) mais souffre de **manque de cohérence** et d'**incomplétude**. 

**Forces:**
- Avatar.tsx très complet
- ColorPicker riche en fonctionnalités
- Bon usage de Tailwind globalement
- Dark mode bien implémenté

**Faiblesses:**
- Pas de DESIGN.md
- Couleurs hardcodées partout
- Composants UI mélangés avec logique métier
- Nombreux composants standards manquants
- Lacunes a11y critiques

**Score 58/100** reflète un système **en construction**, pas **production-ready** pour un vrai design system réutilisable.

**Priorité absolue:** DESIGN.md + tokens CSS + a11y fixes.
