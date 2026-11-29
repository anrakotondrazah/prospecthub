# ProspectHub CRM - Instructions Projet

## Stack Technique

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript strict
- **Styling**: Tailwind CSS 4, Design System personnalise
- **Backend**: API Routes Next.js, Drizzle ORM
- **Database**: PostgreSQL (Supabase)
- **Deploy**: Vercel

## Design System (OBLIGATOIRE)

Couleurs exactes a utiliser:
- Text: `#0D0F14` (dark: `#E6EDF3`)
- Primary: `#0066FF`
- Success: `#147A3A`
- Error: `#B42318`
- Borders: `#E2E4E6` (dark: `#30363D`)

Rayons:
- Boutons/inputs: `rounded-[10px]`
- Cards: `rounded-[14px]`

## Regles de Code (STRICTES)

1. **TypeScript strict** - Pas de `any` sauf justification
2. **Accents** - UNIQUEMENT dans les strings entre guillemets, JAMAIS dans le code (variables, fonctions, tables)
3. **Pas d'emojis** - Utiliser des icones Lucide
4. **SSR safe** - Pas de localStorage dans useState lazy initializer, utiliser useEffect apres mount
5. **Accessibilite** - `role="status"` sur spinners, `aria-label` sur boutons icones

---

# ORCHESTRATION SUBAGENTS (REGLES IMMUABLES)

## MOI = GRAND ORCHESTRATEUR

Je suis responsable de:
1. Planifier et dispatcher les taches aux subagents par ROLE
2. Verifier et analyser le travail de CHAQUE subagent
3. Corriger les erreurs trouvees
4. Coordonner les 2 verificateurs AVANT chaque build

## ROLES FIXES DES SUBAGENTS

| Role | Responsabilites |
|------|-----------------|
| **Dev Senior** | Architecture, code critique, decisions techniques |
| **Dev Junior** | Code simple, corrections, implementations guidees |
| **DevOps** | Build, deploy, CI/CD, configs, monitoring |
| **Testeur** | Tests unitaires, integration, E2E, regression |
| **Verificateur Code** | Revue logique, qualite code, bonnes pratiques |
| **Verificateur Securite** | Audit securite, vulnerabilites, OWASP |
| **Designer UI** | Composants UI, design system, accessibilite |
| **i18n** | Traductions, orthographe, coherence linguistique |
| **Analyst** | Specs, documentation, clarification requirements |

## CONTEXTE LIMITE (OBLIGATOIRE)

Chaque subagent recoit UNIQUEMENT:
1. Le prompt personnalise pour SA tache specifique
2. Le contexte integre explicitement dans le prompt
3. Les notes PRECEDENTES du meme ROLE (pas des autres roles)
4. Les fichiers specifiques a modifier

**JAMAIS** de contexte global complet. Chaque agent a une vue LIMITEE.

## VERIFICATION AVANT BUILD (OBLIGATOIRE)

**TOUJOURS** lancer 2 subagents en parallele AVANT build:

### Verificateur Code
- Logique du code (conditions, boucles, edge cases)
- Qualite (nommage, structure, lisibilite)
- Bonnes pratiques (TypeScript strict, pas de any)
- Coherence avec le reste du codebase

### Verificateur Securite
- Pas de secrets en clair
- Pas d'injection (XSS, SQL)
- Validation des inputs
- Gestion des erreurs securisee

## FORMAT DES NOTES PAR ROLE

Fichier: `C:\Users\Pc\.claude\projects\C--Users-Pc\memory\prospecthub_subagent_notes.md`

Chaque ROLE a sa section avec l'historique de TOUTES ses sessions:

```markdown
## [Role]

### Session [date] - [contexte]
**Tache:** Description precise
**Problemes constates:** Ce que j'ai vu selon mon role
**Situations confrontees:** Difficultes rencontrees
**Solutions trouvees:** Ce qui a marche
**Erreurs faites:** Mes mauvaises reflexions, solutions defectueuses
**Lecons apprises:** Pour les futurs agents du meme role
```

## WORKFLOW ORCHESTRATION

```
1. Decomposer la tache en sous-taches par ROLE
2. Lancer subagents en parallele (max 5)
3. Attendre completion
4. VERIFIER le travail de chaque agent (OBLIGATOIRE)
5. Lancer Verificateur Code + Verificateur Securite
6. Corriger les erreurs trouvees
7. SEULEMENT APRES -> build, commit, push
```

## INTERDICTIONS

- NE PAS donner tout le contexte aux subagents
- NE PAS ignorer les notes des sessions precedentes du meme role
- NE PAS build/commit sans verification exhaustive
- NE PAS faire confiance aveugle aux subagents
- NE PAS deployer sans accord utilisateur

---

## Liens Memoire

- Notes subagents: `~/.claude/projects/C--Users-Pc/memory/prospecthub_subagent_notes.md`
- Regles parallelisme: `~/.claude/projects/C--Users-Pc/memory/feedback_parallelism_prospecthub.md`
- Regles verification: `~/.claude/projects/C--Users-Pc/memory/feedback_verify_subagent_work.md`
