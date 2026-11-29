# urcrm - Brand Guidelines

## Tagline

**"Our CRM is Your CRM."**

---

## 1. Logo

### Concept
Deux cercles asymetriques qui s'enlacent:
- **Grand cercle** = "our" (la plateforme, la communaute)
- **Petit cercle** = "your" (toi, l'utilisateur)

### Versions disponibles

| Fichier | Usage |
|---------|-------|
| `final-symbol.svg` | Symbole noir (master) |
| `final-symbol-color.svg` | Symbole bleu |
| `final-symbol-white.svg` | Symbole blanc (fonds sombres) |
| `final-symbol-small.svg` | Optimise petites tailles |
| `final-lockup-horizontal.svg` | Logo + texte horizontal |
| `final-lockup-vertical.svg` | Logo + texte vertical |

### Espace de protection
Minimum: hauteur du petit cercle autour du logo

### Taille minimum
- Symbole seul: 24px
- Lockup horizontal: 120px de large

---

## 2. Couleurs

### Palette principale

| Nom | HEX | RGB | Usage |
|-----|-----|-----|-------|
| **Violet Electric** | `#7C3AED` | rgb(124, 58, 237) | Logo, CTA, liens |
| **Violet Hover** | `#6D28D9` | rgb(109, 40, 217) | Hover states |
| **Violet Dark** | `#5B21B6` | rgb(91, 33, 182) | Gradients, accents |
| **Violet Light** | `#EDE9FE` | rgb(237, 233, 254) | Backgrounds subtils |
| **Violet Glow** | `#A78BFA` | rgb(167, 139, 250) | Mode sombre |
| **Ink** | `#17191F` | rgb(23, 25, 31) | Texte, logo noir |
| **White** | `#FFFFFF` | - | Fonds, logo inverse |

### Mode sombre

| Nom | HEX | Usage |
|-----|-----|-------|
| **Background** | `#0D1117` | Fond principal |
| **Violet Glow** | `#A78BFA` | Accent mode sombre |

---

## 3. Typographie

### Police principale
**Geist** (ou system-ui fallback)
- Titres: 600 weight
- Corps: 400 weight

### Logotype
Le texte "urcrm" utilise:
- Tout en minuscules
- Font-weight: 600
- Letter-spacing: -1px

---

## 4. Usage correct

### DO
- Utiliser les fichiers SVG fournis
- Respecter l'espace de protection
- Utiliser sur fonds unis ou photos peu chargees
- Version blanche sur fonds sombres

### DON'T
- Deformer les proportions
- Changer les couleurs hors palette
- Ajouter des effets (ombre, lueur)
- Utiliser sous 24px sans version small

---

## 5. Favicon & App Icons

Fichiers dans `exports/`:
- `favicon.ico` (16, 32, 48px)
- `favicon.svg` (scalable)
- `apple-touch-icon.png` (180px)
- `icon-192.png`, `icon-512.png`
- `site.webmanifest`

### Integration HTML
```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
```

---

## 6. Animation

### Animation principale: Ellipse orbitale

Le petit cercle fait une orbite en forme de 8 horizontal autour du point de connexion.
Il reste **toujours enlace** avec le grand cercle, ne depasse jamais.

```css
.urcrm-ellipse .small-circle {
  animation: urcrm-ellipse 8s ease-in-out infinite;
}

@keyframes urcrm-ellipse {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25% { transform: translate(-12px, -20px) scale(0.97); }
  50% { transform: translate(-20px, 0) scale(0.95); }
  75% { transform: translate(-12px, 20px) scale(0.97); }
}
```

### Vitesses disponibles
- `.urcrm-ellipse.slow` - 12s (ambient)
- `.urcrm-ellipse.medium` - 8s (defaut)
- `.urcrm-ellipse.fast` - 5s (dynamique)

### Autres animations disponibles
- **Pulse**: respiration subtile
- **Reveal**: apparition sequentielle (intro/splash)
- **Glow**: halo lumineux violet

---

## 7. Fichiers livres

```
urcrm-concepts/
├── final-symbol.svg          # Master noir
├── final-symbol-color.svg    # Bleu
├── final-symbol-white.svg    # Blanc
├── final-symbol-small.svg    # Petites tailles
├── final-lockup-horizontal.svg
├── final-lockup-vertical.svg
├── exports/
│   ├── favicon.ico
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── icon-192.png
│   ├── icon-512.png
│   ├── site.webmanifest
│   └── head-snippet.html
└── BRAND_GUIDELINES_URCRM.md
```
