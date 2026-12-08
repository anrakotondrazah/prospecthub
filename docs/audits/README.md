# Audits ProspectHub

Ce dossier contient les audits de qualite et les plans de correction pour ProspectHub.

---

## Audit Anti-IA (Unslop)

**Date:** 2026-12-07  
**Score actuel:** 42/100  
**Objectif Phase 1:** 70+/100

### Fichiers

1. **[AUDIT_UNSLOP.md](./AUDIT_UNSLOP.md)** - Rapport complet
   - Score detaille (42/100)
   - Tells IA critiques identifies
   - Plan de correction 3 phases
   - Timeline estimee (13-18h total)

2. **[CHECKLIST_PHASE1.md](./CHECKLIST_PHASE1.md)** - Guide actionnable
   - Checklist step-by-step Phase 1
   - 6 sections avec verifications
   - Duree: 6-8h
   - Impact: +30 points score

3. **[REGEX_FIXES.md](./REGEX_FIXES.md)** - Corrections regex
   - Patterns Find & Replace VS Code
   - Exemples complets avant/apres
   - Commandes verification

4. **[FIXES_UNSLOP.sh](./FIXES_UNSLOP.sh)** - Script bash
   - Corrections automatiques (gradient global)
   - Detection fichiers affectes
   - Backup automatique

---

## Quick Start

### 1. Lire l'audit
```bash
cat docs/audits/AUDIT_UNSLOP.md
```

### 2. Lancer corrections Phase 1
```bash
# Option A: Script automatique (gradient global uniquement)
./docs/audits/FIXES_UNSLOP.sh

# Option B: Checklist manuelle complete
# Suivre docs/audits/CHECKLIST_PHASE1.md
```

### 3. Verifications
```bash
# Gradient violet global
grep -n "radial-gradient.*7C3AED" src/app/globals.css

# Gradients violets composants (doit retourner 0)
grep -rn "from-\[#7C3AED\] to-\[#6D28D9\]" src/ | wc -l

# Classes purple excessives
grep -rn "bg-purple-100" src/ | wc -l
```

---

## Tells IA Critiques Identifies

1. **Gradient violet global** (globals.css:101-117) - MEGA TELL
2. **15 fichiers** avec gradient violet generique
3. **40 fichiers** avec classes purple non-semantiques
4. **8 fichiers** avec shadows glow violet
5. **7 fichiers** avec cards imbriquees (bonus Phase 2)

---

## Plan de Correction

### Phase 1: BLOCANTS (+30 pts, 6-8h)
- Supprimer gradient violet global
- Remplacer gradients violets par couleur solide
- Mapper purple vers couleurs semantiques (red/teal/blue)
- Corriger shadows glow violet

### Phase 2: MOYENS (+15 pts, 4-6h)
- Corriger cards imbriquees
- Limiter glass effects
- Unifier spacing system

### Phase 3: POLISH (+13 pts, 3-4h)
- Audit copy final
- Verifier hover states
- Documentation design system

---

## Score Progression

| Phase | Score | Status |
|-------|-------|--------|
| Actuel | 42/100 | ❌ Tells IA visibles |
| Phase 1 | ~70/100 | 🟡 Corrections majeures |
| Phase 2 | ~85/100 | ✅ Bon niveau |
| Phase 3 | 95+/100 | ✅ Design authentique |

---

## Regles Hallmark Appliquees

- Floor rule #11: "Never a purple-to-blue gradient"
- Floor rule #4: "Never a card inside a card"
- Reflex gate: Generic gradients → Brand specific
- Reflex gate: Decorative colors → Semantic colors

---

## Maintenance

### Re-auditer apres corrections
```bash
# A creer: script de re-audit automatique
npm run audit:unslop
```

### Preventions futures
1. Ajouter pre-commit hook: detecter `from-[#7C3AED] to-[#6D28D9]`
2. Linter custom: bloquer classes purple sans contexte semantique
3. Design tokens: imposer couleurs semantiques dans configs

---

## Ressources

- Hallmark skill: `.claude/skills/hallmark/`
- Design system: `src/app/globals.css` (tokens CSS)
- Tailwind config: `tailwind.config.ts`

---

**Prochaine etape:** Suivre `CHECKLIST_PHASE1.md` pour corrections.
