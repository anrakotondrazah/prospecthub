# urcrm - Instructions Projet

## Stack Technique

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript strict
- **Styling**: Tailwind CSS 4, Design System personnalise
- **Backend**: API Routes Next.js, Drizzle ORM
- **Database**: PostgreSQL (Supabase)
- **Deploy**: Vercel

## Design System (OBLIGATOIRE)

Couleurs exactes a utiliser:
- Text: `#0D0F14` (dark: `#E6EDF3`)
- Primary: `#7C3AED` (Violet Electric)
- Primary Hover: `#6D28D9`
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

## ROLES FIXES DES SUBAGENTS (TOUJOURS SENIOR/EXPERT)

**REGLE CRITIQUE: JAMAIS de roles Junior/Debutant - le ROLE influence la qualite du raisonnement!**
- Sonnet + "Dev Senior" = reflechit en profondeur, edge cases, bonnes pratiques
- Sonnet + "Dev Junior" = raisonnement superficiel, bugs, oublis
- **Cost saving = reduire le MODELE (Opus->Sonnet->Haiku), PAS le ROLE**

| Role | Responsabilites | Expertise |
|------|-----------------|-----------|
| **Dev Senior** | Architecture, features, code critique | 10+ ans exp, patterns avances |
| **Dev Senior (simple)** | Code simple, corrections | Meme rigueur Senior, tache reduite |
| **DevOps Senior** | Build, deploy, CI/CD, configs | Infrastructure, Vercel, GitHub Actions |
| **QA Lead** | Tests unitaires, integration, E2E | Jest, Playwright, edge cases |
| **Verificateur Senior** | Revue logique, qualite code | Clean code, SOLID, DRY |
| **Expert Securite** | Audit securite, vulnerabilites | XSS, injection, auth, OWASP |
| **Designer Senior** | Composants UI, design system | Tailwind, a11y, UX |
| **Linguiste Senior** | Traductions, orthographe | FR/EN/ES/PT/IT/NL |
| **Analyst Senior** | Specs, documentation | Business logic |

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

## FORMAT DES NOTES PAR ROLE (OBLIGATOIRE - CONTINUITE)

Fichier: `.claude/memory/prospecthub_subagent_notes.md`

**REGLE CRITIQUE: Chaque subagent DOIT retourner ses notes dans CE format. PAS OPTIONNEL.**

```markdown
## [Role] - Session [date]

**Tache assignee:** [description precise]

**Problemes constates (SELON MON ROLE):**
- [meme EN DEHORS du scope demande!]
- [failles, bugs, incoherences que j'ai VU]

**Approche utilisee:**
- [comment j'ai procede, etapes]

**Solutions NON abouties:**
- [ce que j'ai essaye qui n'a PAS marche et POURQUOI]

**Solutions trouvees:**
- [ce qui a marche]

**Situations confrontees:**
- [difficultes rencontrees]

**Erreurs faites:**
- [mauvais raisonnements, oublis, bugs introduits]

**Lecons apprises:**
- [pour les futurs agents du meme role]

**ALERTES HORS SCOPE (CRITIQUE):**
- [failles/bugs trouves EN DEHORS de la demande - L'ORCHESTRATEUR DOIT TRAITER]
```

## PROMPT SUBAGENT OBLIGATOIRE

Chaque appel de subagent DOIT inclure dans le prompt:

```
1. ROLE: Tu es [Role] SENIOR avec 10+ ans d'experience
2. CONTEXTE: Projet ProspectHub, stack [details], design system [standards]
3. NOTES PRECEDENTES: [copier les notes du meme role depuis prospecthub_subagent_notes.md]
4. TACHE: [description precise avec fichiers specifiques]
5. FICHIERS: [chemins exacts a lire/modifier]
6. FORMAT RETOUR: Tu DOIS retourner tes notes dans le format ci-dessus
7. ALERTES: Si tu constates un probleme EN DEHORS de ta tache, NOTE-LE dans ALERTES HORS SCOPE
```

**CONTINUITE:** L'orchestrateur lit les notes precedentes AVANT d'appeler, et MAJ les notes APRES retour.

## WORKFLOW ORCHESTRATION

```
1. MODE PLAN au debut de chaque session ProspectHub
2. LIRE prospecthub_subagent_notes.md pour chaque role a utiliser
3. Decomposer la tache en sous-taches par ROLE
4. Lancer subagents en parallele (max 5) avec:
   - Role SENIOR/EXPERT
   - Contexte specifique
   - Notes precedentes du role
   - Format de retour OBLIGATOIRE
5. Attendre completion
6. VERIFIER le travail de chaque agent (OBLIGATOIRE - pas de confiance aveugle!)
   - Lire 2-3 fichiers modifies pour verifier qualite
   - Grep pour patterns attendus
7. MAJ prospecthub_subagent_notes.md avec les notes retournees
8. TRAITER les ALERTES HORS SCOPE signalees
9. Lancer Verificateur Senior + Expert Securite
10. Corriger les erreurs trouvees
11. SEULEMENT APRES -> build, commit, push
```

## VERIFICATION APRES RETOUR SUBAGENT (OBLIGATOIRE)

**PAS DE CONFIANCE AVEUGLE!** Quand un subagent termine:
1. Lire au moins 2-3 fichiers modifies (ou TOUS si moins de 2) pour verifier la qualite
2. Grep pour les patterns demandes (ex: `grep -r "rounded-\[14px\]" src/`)
3. Verifier que les instructions ont ete suivies
4. SEULEMENT APRES -> lancer les verificateurs

## INTERDICTIONS

- NE PAS donner tout le contexte aux subagents
- NE PAS ignorer les notes des sessions precedentes du meme role
- NE PAS build/commit sans verification exhaustive
- NE PAS appeler subagent SANS inclure le format de retour obligatoire
- NE PAS ignorer les ALERTES HORS SCOPE signalees par subagents
- NE PAS oublier de MAJ prospecthub_subagent_notes.md apres chaque retour
- NE PAS faire confiance aveugle aux subagents
- NE PAS deployer sans accord utilisateur

---

# WORKFLOW PR / DEPLOY (OBLIGATOIRE)

## Avant chaque merge

```
1. Creer une PR sur GitHub
2. Lancer minuteur 10 min (attente CodeRabbit)
3. Lire TOUS les commentaires CodeRabbit
4. Corriger les commentaires (lancer subagents si necessaire)
5. Re-push et re-attendre CodeRabbit
6. Repeter jusqu'a max 2 commentaires mineurs
7. SEULEMENT APRES -> merge autorise
```

## Avant chaque deploy

```
1. PR mergee sur main/master
2. Verification build local OK (npm run build)
3. ATTENDRE accord utilisateur explicite
4. Deploy: vercel --prod
5. Verifier URL de prod fonctionne
```

## Commandes utiles

- Declencher review: `gh pr comment <num> --body "@coderabbitai review"`
- Voir commentaires: `gh pr view <num> --comments`
- Deploy: `vercel --prod`

---

## Liens Memoire

Notes et regles sont stockees dans le repertoire memoire Claude Code local (`.claude/memory/`).
Pour les contributeurs: consulter `docs/CONTRIBUTING.md` pour l'organisation des notes.
