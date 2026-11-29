# Verification Accessibilite - Pages Settings

**Date:** 2026-11-29
**Auditeur:** Accessibility Expert (WCAG)
**Scope:** `src/app/(app)/settings/**/*.tsx` + composants partages

---

## ARIA

### aria-hidden manquants sur icones decoratives

| Fichier | Ligne | Element | Fix |
|---------|-------|---------|-----|
| SettingsClient.tsx | 173-176 | `<svg>` Profile icon | `aria-hidden="true"` |
| SettingsClient.tsx | 183-186 | `<svg>` Preferences icon | `aria-hidden="true"` |
| SettingsClient.tsx | 193-196 | `<svg>` Security icon | `aria-hidden="true"` |
| SettingsClient.tsx | 201-207 | `<svg>` Team icon | `aria-hidden="true"` |
| SettingsClient.tsx | 213-218 | `<svg>` Account icon | `aria-hidden="true"` |
| SettingsClient.tsx | 430 | `<div className="animate-spin">` | `role="status" aria-label="Chargement"` |
| SettingsClient.tsx | 571 | `<svg>` Shield icon 2FA | `aria-hidden="true"` |
| SettingsClient.tsx | 599-603 | `<svg>` Computer icon | `aria-hidden="true"` |
| SettingsClient.tsx | 692-697 | `<svg>` Team empty state | `aria-hidden="true"` |
| SettingsClient.tsx | 709-714 | `<svg>` Team card icon | `aria-hidden="true"` |
| SettingsClient.tsx | 813-814 | `<svg>` Config icons | `aria-hidden="true"` |
| SettingsClient.tsx | 817-818 | `<svg>` Chevron icon | `aria-hidden="true"` |
| SettingsClient.tsx | 827-828 | `<svg>` Integrations icon | `aria-hidden="true"` |
| SettingsClient.tsx | 831-832 | `<svg>` Chevron icon | `aria-hidden="true"` |
| SettingsClient.tsx | 841-843 | `<svg>` Brand icon | `aria-hidden="true"` |
| SettingsClient.tsx | 846-847 | `<svg>` Chevron icon | `aria-hidden="true"` |
| SettingsHeader.tsx | 118 | `<ExternalLink>` icon | `aria-hidden="true"` |
| notifications/page.tsx | 34-37 | `<svg>` Lead icon | `aria-hidden="true"` |
| notifications/page.tsx | 44-50 | `<svg>` Report icon | `aria-hidden="true"` |
| notifications/page.tsx | 57-61 | `<svg>` Task icon | `aria-hidden="true"` |
| notifications/page.tsx | 68-72 | `<svg>` Bell icon | `aria-hidden="true"` |
| notifications/page.tsx | 263-267 | `<svg>` Info icon | `aria-hidden="true"` |
| security/page.tsx | 290-298 | `<svg>` Shield icon | `aria-hidden="true"` |
| security/page.tsx | 363-374 | `<svg>` Computer icon | `aria-hidden="true"` |
| 2fa/page.tsx | 187-189 | `<Smartphone>` icon | `aria-hidden="true"` |
| 2fa/page.tsx | 211-213 | `<MessageSquare>` icon | `aria-hidden="true"` |
| 2fa/page.tsx | 229-231 | `<Mail>` icon | `aria-hidden="true"` |
| branding/page.tsx | 172 | `<Upload>` icon | `aria-hidden="true"` |
| branding/page.tsx | 208 | `<Upload>` icon | `aria-hidden="true"` |
| branding/page.tsx | 250 | `<Palette>` icon | `aria-hidden="true"` |
| branding/page.tsx | 280 | `<Palette>` icon | `aria-hidden="true"` |
| integrations/page.tsx | 37-72 | Icones integrations (Mail, Calendar, etc.) | `aria-hidden="true"` |
| pipelines/page.tsx | 143 | `<Settings>` icon | `aria-hidden="true"` |
| pipelines/page.tsx | 149 | `<Copy>` icon | `aria-hidden="true"` |
| pipelines/page.tsx | 154 | `<Trash2>` icon | `aria-hidden="true"` |
| workflows/page.tsx | 99 | `<Workflow>` icon | `aria-hidden="true"` |
| workflows/page.tsx | 110 | `<Play>` icon | `aria-hidden="true"` |
| workflows/page.tsx | 122 | `<TrendingUp>` icon | `aria-hidden="true"` |
| workflows/page.tsx | 203-204 | `<Clock>` icon | `aria-hidden="true"` |
| workflows/page.tsx | 292 | `<Bell>` icon | `aria-hidden="true"` |

### aria-label manquants sur boutons

| Fichier | Ligne | Element | Fix |
|---------|-------|---------|-----|
| SettingsClient.tsx | 580-586 | `<button>` Configure 2FA | `aria-label="Configurer l'authentification a deux facteurs"` |
| SettingsClient.tsx | 633-639 | `<button>` Invite disabled | `aria-label="Inviter un membre (bientot disponible)"` |
| SettingsClient.tsx | 682-688 | `<button>` Create team disabled | `aria-label="Creer une equipe (bientot disponible)"` |
| SettingsClient.tsx | 764-770 | `<button>` Upgrade disabled | `aria-label="Passer a Pro (bientot disponible)"` |
| SettingsClient.tsx | 791-797 | `<button>` Delete account disabled | `aria-label="Supprimer le compte (bientot disponible)"` |
| SettingsClient.tsx | 861-866 | `<button>` View details | `aria-label="Voir les details du plan"` |
| branding/page.tsx | 160-163 | `<div onClick>` Logo upload | Remplacer par `<button aria-label="Telecharger un logo">` |
| branding/page.tsx | 196-199 | `<div onClick>` Favicon upload | Remplacer par `<button aria-label="Telecharger un favicon">` |
| branding/page.tsx | 347-351 | `<button type="button">` Preview buttons | `aria-hidden="true"` ou retirer focusabilite |
| pipelines/page.tsx | 139-144 | `<button>` Settings sans texte | `aria-label="Parametres du pipeline"` |
| pipelines/page.tsx | 145-150 | `<button>` Copy sans texte | `aria-label="Dupliquer le pipeline"` |
| pipelines/page.tsx | 151-156 | `<button>` Delete sans texte | `aria-label="Supprimer le pipeline"` |
| workflows/page.tsx | 210-224 | `<button>` Toggle status | Ajouter `aria-label` dynamique |
| workflows/page.tsx | 225-230 | `<button>` Delete workflow | `aria-label="Supprimer le workflow"` |
| roles/page.tsx | 220-224 | `<button>` Creer role | `aria-label="Creer un nouveau role"` |
| security/page.tsx | 316-320 | `<button>` Configurer 2FA | `aria-label="Configurer l'authentification a deux facteurs"` |

### aria-expanded manquants sur sections collapsibles

| Fichier | Ligne | Element | Fix |
|---------|-------|---------|-----|
| roles/page.tsx | 302-313 | `<button>` Toggle permission group | `aria-expanded` et `aria-controls` requis |

### aria-describedby manquants sur inputs avec hint

| Fichier | Ligne | Input | Fix |
|---------|-------|-------|-----|
| general/page.tsx | 186-197 | `<input id="domain">` | `aria-describedby="domain-hint"` + ajouter `id="domain-hint"` sur le p.hint |
| workflows/page.tsx | 257-263 | `<input>` Exec limit | `aria-describedby="exec-limit-hint"` |
| workflows/page.tsx | 309-312 | `<select>` Logs retention | `aria-describedby="logs-retention-hint"` |

### role manquants

| Fichier | Ligne | Element | Fix |
|---------|-------|---------|-----|
| SettingsClient.tsx | 430 | Spinner de chargement | `role="status"` |
| profile/page.tsx | 137 | Spinner de chargement | `role="status" aria-label="Chargement"` |
| preferences/page.tsx | 98 | Spinner de chargement | `role="status" aria-label="Chargement"` |
| security/page.tsx | 155 | Spinner de chargement | `role="status" aria-label="Chargement"` |
| regional/page.tsx | 164 | Spinner de chargement | `role="status" aria-label="Chargement"` |
| notifications/page.tsx | 175 | Spinner de chargement | `role="status" aria-label="Chargement"` |
| general/page.tsx | 123 | Spinner de chargement | `role="status" aria-label="Chargement"` |
| branding/page.tsx | 117 | Spinner de chargement | `role="status" aria-label="Chargement"` |
| members/page.tsx | 99 | Spinner de chargement | `role="status" aria-label="Chargement"` |
| teams/page.tsx | 66 | Spinner de chargement | `role="status" aria-label="Chargement"` |
| subscription/page.tsx | 115 | Spinner de chargement | `role="status" aria-label="Chargement"` |
| 2fa/page.tsx | 279-324 | `<table>` | `role="table"` implicite OK mais ajouter `scope="col"` sur `<th>` |

---

## Labels

### Inputs sans label associe

| Fichier | Ligne | Input | Fix |
|---------|-------|-------|-----|
| members/page.tsx | 161-166 | `<input>` Recherche | Ajouter `<label htmlFor="search-members" className="sr-only">Rechercher</label>` |
| members/page.tsx | 172-175 | `<select>` Role filter | Ajouter `aria-label="Filtrer par role"` ou `<label>` |
| members/page.tsx | 188-192 | `<select>` Status filter | Ajouter `aria-label="Filtrer par statut"` ou `<label>` |
| roles/page.tsx | 318-325 | `<AnimatedCheckbox>` | Verifier que `label` prop est bien rendu dans le HTML |
| 2fa/page.tsx | 145-149 | `<input type="radio">` | Le label parent est OK mais ajouter `id` sur chaque radio |
| workflows/page.tsx | 275-278 | `<input type="checkbox">` | Label OK via flex mais ajouter `id` unique |
| workflows/page.tsx | 293-299 | `<input type="email">` | Ajouter `<label>` ou `aria-label="Email de notification"` |

### Inputs file sans label accessible

| Fichier | Ligne | Input | Fix |
|---------|-------|-------|-----|
| branding/page.tsx | 178-184 | `<input type="file" className="hidden">` | OK car aria-label sur bouton declencheur, mais pourrait etre ameliore |

---

## Focus

### Elements sans focus visible

| Fichier | Ligne | Element | Fix |
|---------|-------|---------|-----|
| SettingsClient.tsx | 435-440 | `<button>` Reessayer (preferences) | Manque `focus:ring-2 focus:ring-[#0066FF]` |
| ThemeSettings.tsx | 34-41 | `<button>` Theme buttons | OK avec aria-pressed, mais ajouter `focus:ring-2` |
| integrations/page.tsx | 197-205 | `<button>` Category filter | Ajouter `focus:ring-2 focus:ring-[#0066FF] focus:ring-offset-2` |
| integrations/page.tsx | 207-215 | `<button>` Category filter | Ajouter `focus:ring-2 focus:ring-[#0066FF] focus:ring-offset-2` |
| roles/page.tsx | 227-236 | `<button>` Role card | OK avec border mais ajouter `focus:ring-2` explicite |
| roles/page.tsx | 302-313 | `<button>` Toggle group | Ajouter `focus:ring-2 focus:ring-[#0066FF]` |
| pipelines/page.tsx | 139-144 | `<button>` Action buttons | Ajouter `focus:ring-2` |
| pipelines/page.tsx | 145-150 | `<button>` Action buttons | Ajouter `focus:ring-2` |
| pipelines/page.tsx | 151-156 | `<button>` Action buttons | Ajouter `focus:ring-2` |
| pipelines/page.tsx | 213-216 | `<button>` Modifier etapes | Ajouter `focus:ring-2` |
| subscription/page.tsx | 152-154 | `<button>` Changer plan | OK |
| subscription/page.tsx | 158-160 | `<button>` Annuler | OK |
| 2fa/page.tsx | 268-275 | `<button>` Envoyer rappel | Ajouter `focus:ring-2` |
| 2fa/page.tsx | 314-316 | `<button>` Rappeler | Ajouter `focus:ring-2` |

### Ordre de tabulation

| Fichier | Probleme |
|---------|----------|
| branding/page.tsx | Les `<div onClick>` pour upload ne sont pas dans l'ordre de tab naturel - remplacer par `<button>` |
| roles/page.tsx | L'ordre de focus entre la liste des roles et le panneau des permissions est logique - OK |

---

## Modals

### Focus trap manquant

| Fichier | Ligne | Modal | Fix |
|---------|-------|-------|-----|
| members/page.tsx | 341-424 | `InviteMemberModal` | Implementer focus trap (premier/dernier element, Escape pour fermer) |
| teams/page.tsx | 212-321 | `CreateTeamModal` | Implementer focus trap |
| subscription/page.tsx | 251-276 | Cancel modal | Implementer focus trap |

### aria-modal et role manquants

| Fichier | Ligne | Modal | Fix |
|---------|-------|-------|-----|
| members/page.tsx | 349 | Modal container | `role="dialog" aria-modal="true" aria-labelledby="modal-title"` |
| teams/page.tsx | 220 | Modal container | `role="dialog" aria-modal="true" aria-labelledby="modal-title"` |
| subscription/page.tsx | 253 | Modal container | `role="dialog" aria-modal="true" aria-labelledby="modal-title"` |

### Fermeture au clavier

| Fichier | Ligne | Modal | Fix |
|---------|-------|-------|-----|
| members/page.tsx | 341-424 | `InviteMemberModal` | Ajouter `onKeyDown` pour Escape |
| teams/page.tsx | 212-321 | `CreateTeamModal` | Ajouter `onKeyDown` pour Escape |
| subscription/page.tsx | 251-276 | Cancel modal | Ajouter `onKeyDown` pour Escape |

---

## Contraste

### Texte potentiellement insuffisant

| Fichier | Element | Couleur | Fond | Ratio estime | Fix |
|---------|---------|---------|------|--------------|-----|
| Tous | Texte muted | #9BA0A6 | #FFFFFF | ~3.5:1 | Passer a #6B7280 pour 4.5:1 |
| Tous | Texte muted | #8B949E | #161B22 | ~4:1 | Acceptable (AA large text) |
| Tous | Placeholder | #9BA0A6 | #FFFFFF | ~3.5:1 | Acceptable pour placeholder (non requis AA) |

### Badges et indicateurs

| Fichier | Ligne | Element | Note |
|---------|-------|---------|------|
| roles/page.tsx | 92-94 | Badge "new" | bg-[#E5F5ED] text-[#116D3B] - Ratio OK |
| roles/page.tsx | 93-94 | Badge "beta" | bg-[#FEF3C7] text-[#92400E] - Ratio OK |
| members/page.tsx | 225-227 | Badge "Proprietaire" | bg-[#E8F5E9] text-[#147A3A] - Ratio OK |

---

## Tables

### Headers de table sans scope

| Fichier | Ligne | Table | Fix |
|---------|-------|-------|-----|
| 2fa/page.tsx | 282-295 | Table utilisateurs sans 2FA | Ajouter `scope="col"` sur chaque `<th>` |
| workflows/page.tsx | 148-168 | Table workflows | Ajouter `scope="col"` sur chaque `<th>` |

---

## Composants bien configures (OK)

| Fichier | Element | Accessibilite |
|---------|---------|---------------|
| SettingsHeader.tsx | Breadcrumb | `aria-label="Fil d'Ariane"` et `aria-current="page"` OK |
| SettingsNavSection.tsx | Section expandable | `aria-expanded` et `aria-controls` OK |
| SettingsNavItem.tsx | Nav item | `aria-current="page"` OK, `focus-visible:ring-2` OK |
| SettingsNavItem.tsx | Lock icon | `aria-label="Donnees sensibles"` OK |
| ThemeSettings.tsx | Theme buttons | `aria-label` et `aria-pressed` OK |
| ProfileImageUpload.tsx | Upload button | `aria-label="Changer la photo"` OK |
| ProfileImageUpload.tsx | File input | `aria-label="Selectionner une image"` OK |
| members/page.tsx | Action button | `aria-label="Actions"` OK |
| members/page.tsx | Icons decoratives | Plusieurs avec `aria-hidden="true"` OK |
| teams/page.tsx | Icons decoratives | Plusieurs avec `aria-hidden="true"` OK |

---

## RESUME

### Problemes par categorie

| Categorie | Nombre | Severite |
|-----------|--------|----------|
| aria-hidden manquants | 42 | Moyenne |
| aria-label manquants | 16 | Haute |
| aria-expanded/controls manquants | 1 | Moyenne |
| aria-describedby manquants | 3 | Basse |
| role manquants (spinners) | 11 | Moyenne |
| Labels inputs manquants | 7 | Haute |
| Focus visible manquant | 12 | Moyenne |
| Focus trap modals | 3 | Haute |
| Modal ARIA manquants | 3 | Haute |
| Fermeture Escape modals | 3 | Moyenne |
| Table scope manquants | 2 | Basse |

### Total

- **Problemes critiques (Haute):** 29
- **Problemes moyens:** 69
- **Problemes bas:** 5
- **Total:** 103 problemes

### Score accessibilite: 6/10

---

## ACTIONS PRIORITAIRES

### 1. Modals (CRITIQUE)
Implementer dans tous les modals:
```tsx
<div
  role="dialog"
  aria-modal="true"
  aria-labelledby="modal-title"
  onKeyDown={(e) => e.key === 'Escape' && onClose()}
>
```

### 2. Spinners de chargement (HAUTE)
Ajouter sur tous les spinners:
```tsx
<div 
  className="animate-spin..." 
  role="status" 
  aria-label="Chargement en cours"
/>
```

### 3. Labels inputs recherche/filtres (HAUTE)
Ajouter:
```tsx
<label htmlFor="search" className="sr-only">Rechercher</label>
<input id="search" ... />
```

### 4. aria-hidden sur icones decoratives (MOYENNE)
Ajouter systematiquement:
```tsx
<Icon aria-hidden="true" />
```

### 5. Focus visible sur boutons (MOYENNE)
Ajouter sur tous les boutons interactifs:
```tsx
className="... focus:ring-2 focus:ring-[#0066FF] focus:ring-offset-2"
```

---

## CONFORMITE WCAG 2.1

| Critere | Niveau | Statut |
|---------|--------|--------|
| 1.1.1 Non-text Content | A | PARTIEL - icones decoratives |
| 1.3.1 Info and Relationships | A | PARTIEL - labels manquants |
| 2.1.1 Keyboard | A | PARTIEL - modals sans trap |
| 2.1.2 No Keyboard Trap | A | OK |
| 2.4.4 Link Purpose | A | OK |
| 2.4.6 Headings and Labels | AA | OK |
| 2.4.7 Focus Visible | AA | PARTIEL |
| 3.3.2 Labels or Instructions | A | PARTIEL |
| 4.1.2 Name, Role, Value | A | PARTIEL - modals, expandables |
