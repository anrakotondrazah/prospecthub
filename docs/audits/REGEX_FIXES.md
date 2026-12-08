# Corrections Regex - Tells IA ProspectHub

**Guide de remplacement pour editeurs (VS Code, Cursor, etc.)**

---

## 1. GRADIENTS VIOLETS GENERIQUES

### Trouver
```regex
bg-gradient-to-br from-\[#7C3AED\] to-\[#6D28D9\]
```

### Remplacer par
```
bg-[#7C3AED]
```

**Files:** 15 fichiers (voir AUDIT_UNSLOP.md)

---

## 2. CLASSES PURPLE → COULEURS SEMANTIQUES

### Security/SSO (bg-purple → bg-red)
**Trouver:**
```regex
(bg-purple-50|bg-purple-100) (.*?)(text-purple-600|text-purple-700)
```

**Remplacer par:**
```
bg-red-50 $2 text-red-600
```

**Dark mode:**
```regex
dark:bg-purple-900/\d+ dark:text-purple-\d+
```
→
```
dark:bg-red-900/20 dark:text-red-400
```

---

### Data/Properties (bg-purple → bg-teal)
**Fichiers cibles:**
- `src/app/(app)/settings/data/properties/*.tsx`
- `src/app/(app)/settings/data/associations/page.tsx`

**Trouver:**
```regex
bg-purple-100 dark:bg-purple-900/30 text-purple-\d+
```

**Remplacer par:**
```
bg-teal-50 dark:bg-teal-900/20 text-teal-600
```

---

### Automation (bg-purple → bg-blue)
**Fichiers cibles:**
- `src/app/(app)/settings/automation/sequences/page.tsx`
- `src/app/(app)/settings/automation/triggers/page.tsx`

**Trouver:**
```regex
bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400
```

**Remplacer par:**
```
bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400
```

---

## 3. SHADOWS AVEC GLOW VIOLET

### Trouver
```regex
shadow-lg shadow-\[#7C3AED\]/\d+
```

### Remplacer par
```
shadow-lg
```

**OU** pour hover states:
```regex
hover:shadow-xl hover:shadow-\[#7C3AED\]/\d+
```
→
```
hover:shadow-xl
```

---

## 4. ICONS DANS GRADIENTS VIOLETS

### Trouver (containers icones)
```regex
<div className="w-\d+ h-\d+ (.*?)bg-gradient-to-br from-\[#7C3AED\] to-\[#6D28D9\](.*?)">
```

### Remplacer par
```html
<div className="w-$1 h-$2 $3 bg-[#7C3AED] $4">
```

**Exemple:**
```tsx
// AVANT
<div className="w-10 h-10 bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] rounded-[10px]">

// APRES
<div className="w-10 h-10 bg-[#7C3AED] rounded-[10px]">
```

---

## 5. CARDS IMBRIQUEES (bonus)

### Trouver cards parent
```regex
<div(.*?)rounded-\[14px\](.*?)>
  (.*?)
  <div(.*?)rounded-\[14px\](.*?)>
```

### Action manuelle
1. Parent garde `rounded-[14px]`
2. Enfant passe a `rounded-[10px]` OU supprime radius
3. OU enfant devient `rounded-lg` (8px)

---

## 6. GLASS EFFECTS (globals.css)

**Fichier:** `src/app/globals.css`

### Limiter usage
Ne PAS toucher les classes `.glass-ios` elles-memes.

**Action:** Grep fichiers utilisant `glass-ios`:
```bash
grep -rl "glass-ios" src/
```

**Regles:**
- ✅ Autoriser: Navigation, MegaMenu, Modals
- ❌ Supprimer: Cards, Sections, Footers

---

## EXEMPLES COMPLETS

### Example 1: Logo navigation
**AVANT:**
```tsx
<div className="w-10 h-10 bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] rounded-[10px] shadow-lg shadow-[#7C3AED]/20">
  <Logo />
</div>
```

**APRES:**
```tsx
<div className="w-10 h-10 bg-[#7C3AED] rounded-[10px] shadow-lg">
  <Logo />
</div>
```

---

### Example 2: Security badge
**AVANT:**
```tsx
<span className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
  Enterprise
</span>
```

**APRES:**
```tsx
<span className="bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400">
  Enterprise
</span>
```

---

### Example 3: Data property badge
**AVANT:**
```tsx
<span className="bg-purple-100 dark:bg-purple-900/30 text-purple-600">
  Select
</span>
```

**APRES:**
```tsx
<span className="bg-teal-50 dark:bg-teal-900/20 text-teal-600">
  Select
</span>
```

---

## COMMANDES VS CODE

### Find & Replace avec Regex
1. Ouvrir Find & Replace: `Ctrl+Shift+H` (Windows) / `Cmd+Shift+H` (Mac)
2. Activer **Use Regular Expression** (icone `.*`)
3. Coller pattern dans "Find"
4. Coller replacement dans "Replace"
5. **Preview Changes** avant "Replace All"

---

## VERIFICATION POST-CORRECTION

```bash
# Verifier qu'aucun gradient violet generique ne reste
grep -rn "from-\[#7C3AED\] to-\[#6D28D9\]" src/

# Verifier classes purple restantes
grep -rn "bg-purple-100" src/ | wc -l

# Verifier shadows violets
grep -rn "shadow-\[#7C3AED\]" src/ | wc -l
```

**Target:** 0 occurrences pour chaque commande.

---

## TIMELINE

- Gradients violets: **15 min** (15 fichiers × 1 min)
- Purple → Semantiques: **30 min** (40 fichiers, mapping contexte)
- Shadows violets: **10 min** (8 fichiers)
- Glass cleanup: **20 min** (verification manuelle)

**TOTAL Phase 1:** ~75 min (1h15)

---

**Note:** Ces corrections sont semi-automatiques. Toujours **Preview** avant Replace All pour eviter cassures.
