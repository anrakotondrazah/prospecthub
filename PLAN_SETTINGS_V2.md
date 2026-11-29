# PLAN - Settings V2 & UX Innovations ProspectHub

**Date:** 2026-11-29
**Statut:** A IMPLEMENTER (apres corrections bugs actuels)

---

## 1. COLOR PICKER MODERNE (Priorite HAUTE)

### Concept
Un color picker innovant qui permet:
1. **Recherche par nom de couleur** - Parmi les 140 couleurs CSS nommees (ex: "coral", "steelblue", "lavender")
2. **Modification en temps reel** - Teinte (Hue), Saturation, Luminosite (HSL)
3. **Preview instantane** - Voir l'impact sur les elements du CRM

### Design Reference
- Image: `C:\Users\Pc\Downloads\8ce42ae231a3c7f8b38dea6087c3ee2c.png`
- Style moderne avec curseurs fluides
- Pas de codes hexadecimaux en premier plan (accessibilite)

### Implementation

**Composant:** `src/components/settings/ColorPicker.tsx`

```typescript
interface ColorPickerProps {
  value: string
  onChange: (color: string) => void
  label?: string
}

// Features:
// 1. Input recherche avec autocomplete (140 couleurs)
// 2. Slider Hue (0-360)
// 3. Slider Saturation (0-100%)
// 4. Slider Luminosite (0-100%)
// 5. Preview circulaire
// 6. Code hex/rgb en petit (optionnel)
```

**Liste des 140 couleurs CSS:**
```typescript
const CSS_NAMED_COLORS = [
  { name: 'Alice Blue', value: '#F0F8FF' },
  { name: 'Antique White', value: '#FAEBD7' },
  { name: 'Aqua', value: '#00FFFF' },
  { name: 'Coral', value: '#FF7F50' },
  // ... 136 autres
]
```

**Emplacement:** 
- Settings > Organization > Branding (couleur primaire/secondaire)
- Menu deroulant avatar (raccourci)

### Effort: 4-6h

---

## 2. MENU DEROULANT AVATAR (Priorite HAUTE)

### Concept
Un menu deroulant elegant accessible depuis l'avatar utilisateur dans la sidebar gauche, avec:
- Style **Glass iOS** (backdrop-blur, transparence)
- Animation fluide "huilee"
- Raccourcis parametres frequents

### Position
- A cote de l'icone Notifications dans le header/sidebar
- Avatar rond avec indicateur de statut (online/away/busy)

### Contenu du menu

```
+----------------------------------+
|  [Avatar] Jean Dupont            |
|  jean@acme.fr                    |
|  ● En ligne                      |
+----------------------------------+
|  Theme             [Auto v]      |
|  Couleur primaire  [●] #0066FF   |
|  Langue            [FR v]        |
+----------------------------------+
|  > Mon profil                    |
|  > Preferences                   |
|  > Notifications                 |
+----------------------------------+
|  [!] Deconnexion                 |
+----------------------------------+
```

### Style Glass iOS

```css
.avatar-dropdown {
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
}

/* Dark mode */
.dark .avatar-dropdown {
  background: rgba(22, 27, 34, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
```

### Animation
- **Entree:** scale(0.95) + opacity(0) -> scale(1) + opacity(1)
- **Duration:** 150ms
- **Easing:** cubic-bezier(0.16, 1, 0.3, 1) (spring effect)

```typescript
// Framer Motion
<motion.div
  initial={{ opacity: 0, scale: 0.95, y: -10 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  exit={{ opacity: 0, scale: 0.95, y: -10 }}
  transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
>
```

### Composant: `src/components/layout/AvatarDropdown.tsx`

### Effort: 3-4h

---

## 3. HOVER CARD + CONTAINER TRANSFORM (Priorite MOYENNE)

### Concept (depuis pasted_content)
Animation en 3 etapes pour la navigation Settings:

1. **Hover Card (survol)** - Petit apercu au survol d'un item de navigation
2. **Container Transform (clic)** - Le petit carre s'etire pour devenir la page
3. **Navigation Predictive** - Zero rupture visuelle

### Avantages UX
- L'oeil fixe un point; l'information grandit depuis ce point
- Double niveau de lecture: apercu rapide (survol) ou approfondir (clic)
- Transition fluide sans "saut" visuel

### Implementation

**Phase 1 - Hover Card:**
```typescript
// Au survol d'un item sidebar Settings
<HoverCard openDelay={300}>
  <HoverCardTrigger>
    <NavItem label="Notifications" />
  </HoverCardTrigger>
  <HoverCardContent>
    <div className="p-3 max-w-xs">
      <h4 className="font-medium">Notifications</h4>
      <p className="text-xs text-muted">Email, desktop, mobile</p>
      <div className="mt-2 text-xs">
        4 toggles actifs
      </div>
    </div>
  </HoverCardContent>
</HoverCard>
```

**Phase 2 - Container Transform:**
```typescript
// Utiliser View Transitions API (Chrome 111+)
// ou Framer Motion layoutId

<motion.div layoutId={`settings-${item.id}`}>
  {/* Content expands from hover card position */}
</motion.div>
```

### Reference
- Verifier `prototype.html` sur Bureau: `C:\Users\Pc\Desktop\prototype.html`

### Effort: 6-8h (complexe)

---

## 4. WORKFORCE MANAGEMENT (WFM) - PLANIFIE HIER

### Pages Settings concernees
- `/settings/automation/workflows`
- `/settings/automation/sequences`
- `/settings/automation/triggers`

### A implementer
- Configuration heures de travail
- Calendrier equipe
- Rotations/shifts
- Capacite par agent

### Effort: A estimer

---

## 5. SMTP & PROGRAMMATION - PLANIFIE HIER

### Pages Settings concernees
- `/settings/communications/email-sending`
- `/settings/integrations/email`

### A implementer
- Configuration SMTP custom
- Verification DNS (SPF, DKIM, DMARC)
- Programmation envois (scheduling)
- Quotas et limites

### Effort: A estimer

---

## ORDRE D'IMPLEMENTATION SUGGERE

| Priorite | Feature | Effort | Dependances |
|----------|---------|--------|-------------|
| 1 | Corrections bugs actuels | 8-10h | - |
| 2 | Color Picker moderne | 4-6h | Branding page |
| 3 | Menu deroulant avatar | 3-4h | Layout/Sidebar |
| 4 | WFM | A estimer | Automation pages |
| 5 | SMTP config | A estimer | Communications pages |
| 6 | Hover Card + Transform | 6-8h | View Transitions API |

---

## NOTES TECHNIQUES

### View Transitions API
```javascript
// Pour le Container Transform
document.startViewTransition(() => {
  // Navigate to new page
})
```

### Framer Motion layoutId
```typescript
// Alternative cross-browser
<motion.div layoutId="shared-element">
```

### Glass Effect iOS
```css
/* Necessite backdrop-filter support */
/* Safari: -webkit-backdrop-filter */
/* Fallback: solid background avec opacite */
```

---

**FIN DU PLAN**
