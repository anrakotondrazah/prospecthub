# ✅ Checklist Phase 1 - Corrections Anti-IA

**Objectif:** Passer de 42/100 à 70+/100  
**Temps estime:** 6-8h  
**Impact:** +30 points score Anti-IA

---

## AVANT DE COMMENCER

- [ ] Lire `AUDIT_UNSLOP.md` complet
- [ ] Creer branche Git: `git checkout -b fix/unslop-phase1`
- [ ] Backup: `./docs/audits/FIXES_UNSLOP.sh` (optionnel)

---

## 1. GRADIENT VIOLET GLOBAL (30 min)

**Score impact:** +15 points

### Actions
- [ ] Ouvrir `src/app/globals.css`
- [ ] Lignes 101-117: Supprimer gradient violet body::before
- [ ] Remplacer par: `body::before { content: none; }`
- [ ] Lignes 114-117: Supprimer gradient dark mode
- [ ] Remplacer par: `.dark body::before { content: none; }`

### Verification
```bash
# Verifier que gradient est desactive
grep -A 10 "body::before" src/app/globals.css
# Doit afficher: content: none;
```

- [ ] Lancer dev: `npm run dev`
- [ ] Verifier visuellement: plus de halo violet en haut
- [ ] Tester dark mode: plus de halo violet

**Resultat attendu:** Background neutre, pas de gradient elliptique violet.

---

## 2. GRADIENTS VIOLETS COMPOSANTS (2h)

**Score impact:** +10 points

### Liste fichiers (15 fichiers)
- [ ] `src/app/page.tsx` (ligne 112)
- [ ] `src/app/about/page.tsx` (lignes 74, 132, 164, 199)
- [ ] `src/app/(app)/settings/SettingsClient.tsx` (ligne 659)
- [ ] `src/app/(app)/settings/users/members/page.tsx` (ligne 214)
- [ ] `src/app/(app)/dashboard/page.tsx` (lignes 432, 578)
- [ ] 7 autres fichiers (voir AUDIT_UNSLOP.md section 2)

### Pour chaque fichier
1. Ouvrir fichier
2. Chercher: `bg-gradient-to-br from-[#7C3AED] to-[#6D28D9]`
3. Remplacer par: `bg-[#7C3AED]`
4. Sauvegarder

### OU Find & Replace global (VS Code)
- [ ] `Ctrl+Shift+H` (Use Regex activé)
- [ ] Find: `bg-gradient-to-br from-\[#7C3AED\] to-\[#6D28D9\]`
- [ ] Replace: `bg-[#7C3AED]`
- [ ] Preview → Replace All (src/ uniquement)

### Verification
```bash
# Doit retourner 0 occurrences
grep -rn "from-\[#7C3AED\] to-\[#6D28D9\]" src/ | wc -l
```

- [ ] Verifier visuellement: logos, avatars, icons OK

---

## 3. CLASSES PURPLE → COULEURS SEMANTIQUES (3h)

**Score impact:** +8 points

### 3.1 Security/SSO (bg-purple → bg-red)
**Fichiers:**
- [ ] `src/app/(app)/settings/security/sso/page.tsx`
- [ ] `src/app/(app)/settings/security/ip-restrictions/page.tsx`
- [ ] `src/app/(app)/settings/organization/domains/page.tsx`

**Remplacement:**
```
bg-purple-50 → bg-red-50
bg-purple-100 → bg-red-50
text-purple-600 → text-red-600
text-purple-700 → text-red-600
dark:bg-purple-900/30 → dark:bg-red-900/20
dark:text-purple-400 → dark:text-red-400
```

### 3.2 Data/Properties (bg-purple → bg-teal)
**Fichiers:**
- [ ] `src/app/(app)/settings/data/properties/page.tsx`
- [ ] `src/app/(app)/settings/data/properties/companies/page.tsx`
- [ ] `src/app/(app)/settings/data/properties/contacts/page.tsx`
- [ ] `src/app/(app)/settings/data/properties/deals/page.tsx`
- [ ] `src/app/(app)/settings/data/associations/page.tsx`

**Remplacement:**
```
bg-purple-100 → bg-teal-50
text-purple-500 → text-teal-600
text-purple-600 → text-teal-600
dark:bg-purple-900/30 → dark:bg-teal-900/20
dark:text-purple-400 → dark:text-teal-400
```

### 3.3 Automation (bg-purple → bg-blue)
**Fichiers:**
- [ ] `src/app/(app)/settings/automation/sequences/page.tsx`
- [ ] `src/app/(app)/settings/automation/triggers/page.tsx`

**Remplacement:**
```
bg-purple-100 → bg-blue-50
text-purple-600 → text-blue-600
dark:bg-purple-900/30 → dark:bg-blue-900/20
dark:text-purple-400 → dark:text-blue-400
```

### 3.4 Autres (bg-purple → bg-gray)
**Fichiers restants:**
- [ ] `src/app/(app)/settings/data-management/audit-logs/page.tsx`
- [ ] `src/app/(app)/settings/users/presets/page.tsx`
- [ ] `src/app/(app)/settings/users/roles/page.tsx`

**Remplacement:**
```
bg-purple-100 → bg-gray-100
text-purple-600 → text-gray-600
dark:bg-purple-900/30 → dark:bg-gray-800/50
dark:text-purple-400 → dark:text-gray-400
```

### Verification
```bash
# Doit retourner 0 occurrences decoratives
grep -rn "bg-purple-100" src/ | wc -l
# Note: Acceptable si reste dans contexte semantique clair
```

---

## 4. SHADOWS GLOW VIOLET (1h)

**Score impact:** +5 points

### Fichiers
- [ ] `src/app/page.tsx` (ligne 112)
- [ ] `src/app/about/page.tsx` (ligne 74)
- [ ] `src/app/globals.css` (ligne 976-979 - progress bar hover)

### Pour chaque fichier
1. Chercher: `shadow-[#7C3AED]/20`
2. Supprimer la partie coloree
3. Garder uniquement: `shadow-lg`

**Exemple:**
```tsx
// AVANT
className="shadow-lg shadow-[#7C3AED]/20 hover:shadow-xl hover:shadow-[#7C3AED]/30"

// APRES
className="shadow-lg hover:shadow-xl"
```

### Verification
```bash
# Doit retourner 0 occurrences
grep -rn "shadow-\[#7C3AED\]" src/ | wc -l
```

---

## 5. TESTS & VERIFICATION (30 min)

### Build
- [ ] `npm run build`
- [ ] Aucune erreur TypeScript
- [ ] Aucune erreur Tailwind

### Visuel (dev mode)
- [ ] Page d'accueil (`/`)
  - [ ] Plus de gradient violet global
  - [ ] Logo avec bg violet solide (pas gradient)
  - [ ] Pas de glow violet excessif
  
- [ ] Page About (`/about`)
  - [ ] Hero section OK
  - [ ] Cards valeurs OK
  - [ ] Team cards OK

- [ ] Settings Security (`/settings/security/sso`)
  - [ ] Badges rouges (pas violet)
  
- [ ] Settings Data (`/settings/data/properties`)
  - [ ] Badges teal (pas violet)

- [ ] Settings Automation (`/settings/automation/sequences`)
  - [ ] Badges bleus (pas violet)

### Dark mode
- [ ] Toutes les pages ci-dessus en dark mode
- [ ] Contrastes lisibles
- [ ] Pas de gradient violet

---

## 6. COMMIT & PUSH

- [ ] Verifier diff Git (doit etre propre)
- [ ] Commit:
```bash
git add .
git commit -m "fix(ui): remove AI tells - purple gradients & semantic colors

- Remove global violet gradient (globals.css body::before)
- Replace all purple gradients with solid #7C3AED
- Map purple classes to semantic colors:
  * Security → red
  * Data → teal  
  * Automation → blue
  * Default → gray
- Remove colored shadows (violet glow)

Score Anti-IA: 42 → ~70+/100
See: docs/audits/AUDIT_UNSLOP.md"
```

- [ ] Push: `git push origin fix/unslop-phase1`
- [ ] Creer PR sur GitHub
- [ ] Attendre CodeRabbit review

---

## RESULTAT ATTENDU

### Avant (Score 42/100)
- ❌ Gradient violet global partout
- ❌ 15 fichiers avec gradients violets
- ❌ 40 fichiers avec classes purple
- ❌ Shadows avec glow violet

### Apres Phase 1 (Score ~70/100)
- ✅ Background neutre global
- ✅ Couleur solide brand (#7C3AED) uniquement
- ✅ Couleurs semantiques (red, teal, blue, gray)
- ✅ Shadows neutres

### Prochaine etape
- Phase 2: Cards imbriquees + spacing coherent (+15 points)
- Phase 3: Polish final (+13 points)
- **Target final:** 95+/100

---

## TROUBLESHOOTING

### "Build error apres remplacement"
→ Verifier que aucun `]` ou `[` manquant dans classes Tailwind

### "Couleurs trop fortes en light mode"
→ Utiliser `bg-{color}-50` pour backgrounds clairs
→ Utiliser `text-{color}-600` pour textes

### "Dark mode illisible"
→ Verifier contrastes:
- Backgrounds: `dark:bg-{color}-900/20`
- Textes: `dark:text-{color}-400`

### "Git diff trop gros"
→ Normal si 40+ fichiers modifies
→ Verifier que SEULES les classes couleurs changent
→ Pas de modifications logique/structure

---

**Duree reelle estimee:** 6-8h (avec tests)  
**Break recommandes:** Pause 15 min toutes les 2h

**Bon courage! 🚀**
