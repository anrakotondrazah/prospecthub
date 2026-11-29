# AUDIT EXHAUSTIF - Refactoring Settings ProspectHub

**Date:** 2026-11-29
**Objectif:** Comparer l'ancien SettingsClient.tsx avec les 51 nouvelles pages pour identifier les divergences et risques avant PR

---

## 1. ANALYSE DE L'ANCIEN SettingsClient.tsx (873 lignes)

### 1.1 APIs UTILISEES (FONCTIONNELLES)

| Endpoint | Methode | Usage | Statut |
|----------|---------|-------|--------|
| `/api/settings/preferences` | GET | Charger notifications | ACTIF |
| `/api/settings/preferences` | PATCH | Sauvegarder notifications | ACTIF |
| `/api/settings/security` | POST | Changer mot de passe | ACTIF |
| `/api/members` | GET | Liste membres organisation | ACTIF |
| `/api/teams` | GET | Liste equipes | ACTIF |

### 1.2 STRUCTURE DONNEES NOTIFICATIONS (CRITIQUE)

```typescript
// Format API (snake_case)
{
  notifications: {
    email_new_lead: boolean,
    email_weekly_report: boolean,
    email_task_reminder: boolean,
    browser: boolean
  }
}

// Format Frontend (camelCase)
{
  emailNewLead: boolean,
  emailWeeklyReport: boolean,
  emailTaskReminder: boolean,
  browserNotifications: boolean
}
```

### 1.3 PATTERNS UI/UX VALIDES

1. **Messages feedback:**
   - Succes: `text-[#147A3A]` / `dark:text-[#4ADE80]`
   - Erreur: `text-[#B42318]` / `dark:text-red-400`
   - Timeout auto: 3000ms (notifications), 5000ms (password)

2. **Loading states:**
   - Spinner: `animate-spin w-6 h-6 border-2 border-[#0066FF] border-t-transparent rounded-full`
   - Boutons disabled pendant loading

3. **Boutons "Bientot disponible":**
   - Style: `text-[#9BA0A6] border border-[#E2E4E6] dark:border-[#30363D] rounded-lg cursor-not-allowed`
   - Attribut: `disabled title="Bientot disponible"`

4. **Cards:**
   - Style: `bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6 transition-colors duration-200`

5. **Inputs:**
   - Disabled: `bg-[#F5F7F9] dark:bg-[#0D1117] text-[#9BA0A6] dark:text-[#8B949E] cursor-not-allowed`
   - Active: `bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:ring-2 focus:ring-[#0066FF]`

6. **Couleurs exactes:**
   - Texte principal: `#0D0F14` / dark: `#E6EDF3`
   - Texte secondaire: `#4E525A` / dark: `#8B949E`
   - Texte muted: `#9BA0A6` / dark: `#8B949E`
   - Primary blue: `#0066FF` / dark: `#58A6FF`
   - Success: `#147A3A` / dark: `#4ADE80`
   - Error: `#B42318` / dark: `red-400`
   - Warning/Orange: `#E65100`

### 1.4 LOGIQUE METIER CRITIQUE

1. **Chargement preferences au mount:**
```typescript
useEffect(() => {
  async function loadPreferences() {
    setIsLoadingPreferences(true)
    setPreferencesError(null)
    try {
      const response = await fetch('/api/settings/preferences')
      // ... parsing avec fallback values
    } catch (error) {
      setPreferencesError('Erreur de connexion')
    } finally {
      setIsLoadingPreferences(false)
    }
  }
  loadPreferences()
}, [])
```

2. **Lazy loading equipe (seulement quand tab actif):**
```typescript
useEffect(() => {
  if (activeTab !== 'team') return
  // ... fetch members et teams
}, [activeTab])
```

3. **Validation mot de passe:**
   - Verification correspondance confirmPassword
   - Minimum 8 caracteres
   - Messages erreur specifiques

4. **Retry mechanism:**
```typescript
const retryLoadPreferences = () => {
  setIsLoadingPreferences(true)
  setPreferencesError(null)
  fetch('/api/settings/preferences')
    .then(...)
    .catch(() => setPreferencesError('Erreur de connexion'))
    .finally(() => setIsLoadingPreferences(false))
}
```

### 1.5 TEXTES FRANÇAIS (MICRO-COPY)

```
- "Paramètres"
- "Gérez votre compte et vos preferences"
- "Photo de profil"
- "Informations"
- "Prenom" / "Nom"
- "Organisation"
- "Secteur"
- "Notifications"
- "Configurez vos preferences de notification"
- "Nouveaux leads" / "Recevez un email pour chaque nouveau lead"
- "Rapport hebdomadaire" / "Resume de votre activite chaque lundi"
- "Rappels de taches" / "Notifications pour les taches a venir"
- "Notifications navigateur" / "Alertes en temps reel dans votre navigateur"
- "Enregistrer" / "Enregistrement..."
- "Preferences enregistrees"
- "Erreur lors du chargement des preferences"
- "Erreur de connexion"
- "Reessayer"
- "Changer le mot de passe"
- "Mot de passe actuel"
- "Nouveau mot de passe"
- "Confirmer le mot de passe"
- "Minimum 8 caracteres"
- "Les mots de passe ne correspondent pas"
- "Le mot de passe doit contenir au moins 8 caracteres"
- "Mot de passe modifie avec succes"
- "Modifier le mot de passe" / "Modification..."
- "Authentification a deux facteurs"
- "Renforcez la securite de votre compte avec la verification en deux etapes."
- "2FA non active"
- "Application TOTP recommandee"
- "Configurer"
- "Sessions actives"
- "Gerez les appareils connectes a votre compte."
- "Session actuelle"
- "Navigateur - En ligne"
- "Active"
- "Membres" / "Inviter"
- "Aucun membre dans l'organisation."
- "Proprietaire"
- "Inactif"
- "Equipes" / "Creer une equipe"
- "Aucune equipe creee."
- "Les equipes permettent d'organiser vos membres."
- "membre(s)"
- "Manager:"
- "Plan actuel"
- "Free"
- "Actuel"
- "50 leads/mois"
- "1 utilisateur"
- "Export CSV"
- "Passer a Pro"
- "Session"
- "Connecte en tant que"
- "Zone de danger"
- "Actions irreversibles sur votre compte"
- "Supprimer le compte"
- "Configuration"
- "Proprietes personnalisées"
- "Integrations"
- "Identite de marque"
- "Voir details"
- "Bientôt disponible"
```

---

## 2. POINTS DE VERIFICATION NOUVELLES PAGES

### 2.1 PAGES A VERIFIER EN PRIORITE (utilisent APIs existantes)

| Nouvelle Page | Doit utiliser | A verifier |
|---------------|---------------|------------|
| `account/profile/page.tsx` | ProfileImageUpload, router.refresh() | Meme comportement avatar |
| `account/notifications/page.tsx` | `/api/settings/preferences` | Meme structure donnees |
| `account/security/page.tsx` | `/api/settings/security` | Meme validation password |
| `users/members/page.tsx` | `/api/members` | Meme affichage membres |
| `users/teams/page.tsx` | `/api/teams` | Meme affichage equipes |

### 2.2 QUESTIONS CRITIQUES

1. **i18n / Changement de langue:**
   - Les textes sont-ils hardcodes en francais?
   - Y a-t-il un systeme de traduction prevu?
   - Les accents sont-ils correctement encodes (UTF-8)?

2. **Coherence API:**
   - Les nouvelles pages appellent-elles les memes endpoints?
   - Le format de donnees est-il identique (snake_case API vs camelCase frontend)?

3. **Gestion erreurs:**
   - Retry button present?
   - Messages d'erreur user-friendly?
   - Timeout sur les messages de succes?

4. **Accessibilite:**
   - `aria-describedby` sur les inputs?
   - `aria-hidden` sur les icones decoratives?
   - Focus states visibles?

5. **Responsive:**
   - Layout mobile OK?
   - Touch targets suffisants (min 44px)?

---

## 3. ELEMENTS A CONSERVER DE L'ANCIEN CODE

### 3.1 Composants reutilises (OK)
- `ProfileImageUpload`
- `SaveButton`
- `AnimatedCheckbox`
- `LogoutButton`
- `TabBar` (pour sous-navigation si besoin)

### 3.2 Logique a reproduire exactement
- Structure donnees notifications (email_new_lead, etc.)
- Validation mot de passe (8 chars, confirmation)
- Pattern retry avec bouton
- Timeout messages feedback

### 3.3 Quick Links sidebar
L'ancien avait une sidebar avec liens rapides vers:
- `/settings/properties`
- `/settings/integrations`
- `/settings/brand`

La nouvelle architecture a une sidebar complete - VERIFIER qu'elle inclut ces liens.

---

## 4. RISQUES IDENTIFIES

### 4.1 RISQUE ELEVE

| ID | Risque | Impact | Mitigation |
|----|--------|--------|------------|
| R1 | Structure notifications differente | Sauvegarde echoue silencieusement | Verifier mapping exact |
| R2 | Endpoint password different | Changement password casse | Verifier POST /api/settings/security |
| R3 | Pas de retry sur erreur | UX degradee | Ajouter bouton retry |
| R4 | Messages succes sans timeout | Pollution UI | Ajouter setTimeout |

### 4.2 RISQUE MOYEN

| ID | Risque | Impact | Mitigation |
|----|--------|--------|------------|
| R5 | Couleurs differentes | Incoherence visuelle | Audit couleurs |
| R6 | Textes differents | Confusion utilisateur | Audit micro-copy |
| R7 | Pas de loading state | UX degradee | Ajouter spinners |

### 4.3 RISQUE FAIBLE

| ID | Risque | Impact | Mitigation |
|----|--------|--------|------------|
| R8 | Boutons "Bientot" mal stylises | Incoherence mineure | Verifier style |
| R9 | Cards padding different | Incoherence mineure | Verifier p-4 lg:p-6 |

---

## 5. CHECKLIST VERIFICATION PAR PAGE

### account/profile/page.tsx
- [ ] ProfileImageUpload present et fonctionnel
- [ ] router.refresh() apres upload
- [ ] Champs Prenom/Nom disabled avec bon style
- [ ] Organisation affichee

### account/preferences/page.tsx
- [ ] ThemeSettings inclus
- [ ] Liens corrects

### account/notifications/page.tsx
- [ ] Appel GET /api/settings/preferences au mount
- [ ] Mapping snake_case -> camelCase correct
- [ ] 4 toggles: emailNewLead, emailWeeklyReport, emailTaskReminder, browserNotifications
- [ ] Appel PATCH /api/settings/preferences avec bon format
- [ ] Message succes avec timeout 3000ms
- [ ] Retry button si erreur
- [ ] Loading spinner pendant chargement

### account/security/page.tsx
- [ ] 3 champs: currentPassword, newPassword, confirmPassword
- [ ] Validation 8 caracteres minimum
- [ ] Validation correspondance passwords
- [ ] Appel POST /api/settings/security avec action: 'change_password'
- [ ] Message succes avec timeout 5000ms
- [ ] Reset form apres succes
- [ ] Section 2FA avec "Bientot disponible"
- [ ] Section Sessions actives

### users/members/page.tsx
- [ ] Appel GET /api/members
- [ ] Affichage avatar avec initiales fallback
- [ ] Badge "Proprietaire" si is_owner
- [ ] Badge "Inactif" si !is_active
- [ ] Role/job_title affiche
- [ ] Bouton "Inviter" (disabled si pas owner)

### users/teams/page.tsx
- [ ] Appel GET /api/teams
- [ ] Affichage nom equipe
- [ ] Compteur membres
- [ ] Affichage manager
- [ ] Empty state si aucune equipe

---

## 6. INSTRUCTIONS POUR SUBAGENTS

### Subagent 1: QA Senior / Testeur Integration
**Mission:** Verifier la coherence fonctionnelle
- Lire chaque nouvelle page account/* et users/*
- Comparer les appels API avec l'ancien SettingsClient
- Verifier la structure des donnees
- Identifier les divergences

### Subagent 2: DevOps Senior / Code Reviewer
**Mission:** Verifier la qualite du code
- Verifier les patterns de gestion d'erreur
- Verifier les loading states
- Verifier l'accessibilite (aria-*)
- Verifier la coherence des styles (couleurs exactes)
- Identifier le code mort ou redondant

---

## 7. ACTIONS REQUISES AVANT PR

1. [ ] Verifier account/notifications/page.tsx utilise exactement le meme format API
2. [ ] Verifier account/security/page.tsx a la meme validation
3. [ ] Verifier users/members/page.tsx appelle /api/members
4. [ ] Verifier users/teams/page.tsx appelle /api/teams
5. [ ] Ajouter retry buttons partout ou il y a fetch
6. [ ] Ajouter timeouts sur messages succes
7. [ ] Verifier tous les textes FR sont corrects
8. [ ] Screenshot Playwright de chaque page avant/apres

---

**FIN DU RAPPORT D'AUDIT**
