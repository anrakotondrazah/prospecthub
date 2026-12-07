# MASTER CONTENT REFERENCE - ProspectHub

**Compile depuis:** HubSpot, Salesforce, Google SRE, Dropbox Careers  
**Date:** 2026-12-07  
**Usage:** Reference unique pour tout le contenu du site

---

## 1. STRUCTURE PAGES (Navigation Complete)

### Pages a Creer/Enrichir

| Page | Priorite | Source Inspiration | Statut |
|------|----------|-------------------|--------|
| `/` (Home) | CRITIQUE | HubSpot CRM | A enrichir |
| `/features` | CRITIQUE | HubSpot Products | A enrichir |
| `/pricing` | CRITIQUE | HubSpot/Salesforce | A enrichir |
| `/docs` | HAUTE | Google SRE Book | A creer |
| `/docs/getting-started` | HAUTE | HubSpot Setup Guide | A creer |
| `/integrations` | HAUTE | HubSpot Marketplace | A creer |
| `/about` | MOYENNE | HubSpot About Us | A creer |
| `/contact` | MOYENNE | Salesforce Contact | A creer |
| `/careers` | BASSE | Dropbox Framework | A creer |
| `/changelog` | BASSE | HubSpot | A creer |
| `/blog` | BASSE | HubSpot Blog | Futur |
| `/customers` | BASSE | Salesforce Stories | Futur |

### Navigation Header

```
Produit
├── Fonctionnalites
├── Tarifs
├── Integrations
├── Changelog
└── Roadmap (futur)

Ressources
├── Documentation
├── Centre d'aide
├── Blog (futur)
├── Guides
└── API Reference

Entreprise
├── A propos
├── Carrieres
├── Contact
└── Statut systeme
```

---

## 2. TONE OF VOICE

### Classification Cible
**Professionnel-Amical** (style HubSpot) avec touche francaise

### Regles d'Ecriture

| Aspect | A Faire | A Eviter |
|--------|---------|----------|
| Registre | Vouvoiement (site), Tutoiement (app) | Jargon technique inutile |
| Resultats | Chiffres concrets, metriques | Promesses vagues |
| Accessibilite | "Simple d'utilisation" | "Puissant", "Revolutionnaire" |
| Confiance | RGPD, securite en avant | "Le meilleur", superlatifs |
| Action | Verbes directs, CTAs clairs | Passif, conditionnel |

### Formulations Types

**Ouvertures conversationnelles:**
- "Vos prospects meritent mieux qu'un fichier Excel."
- "Fini les donnees perimes."
- "Concentrez-vous sur la vente, pas sur la saisie."

**Benefices avant features:**
- "Enrichissez vos prospects en quelques clics" (pas "API d'enrichissement")
- "Trouvez les bonnes entreprises" (pas "Scraping intelligent")
- "Gardez vos donnees a jour" (pas "Synchronisation automatique")

**Phrases confiance (Salesforce-style):**
- "[X] entreprises francaises nous font confiance"
- "Donnees hebergees en France, RGPD natif"
- "Support francais, reponse sous 24h"

---

## 3. SECTIONS TYPE

### 3.1 HERO Section

**Structure HubSpot/Salesforce:**
```
[Badge optionnel: "Nouveau" ou "Beta"]

# Titre Principal (H1)
avec **emphase** sur le benefice cle

Description 1-2 phrases max.
Probleme resolu + solution.

[CTA Principal] [CTA Secondaire]
"Essai gratuit"  "Voir la demo"

[Trust micro: "Pas de carte requise" ou "+500 entreprises"]
```

**Exemple ProspectHub:**
```
# Trouvez vos prochains clients
avec des **donnees verifiees**

Accedez a +50 000 entreprises francaises.
Enrichissement automatique, RGPD natif.

[Commencer gratuitement] [Voir en 2 min]
Pas de carte bancaire requise
```

### 3.2 FEATURES Section

**Pattern Cards (HubSpot):**
```
## Titre Section (benefice, pas feature)

[Grid 3 cols ou Bento asymetrique]

Card:
├── Icone (Lucide, 24px)
├── Titre (court, action)
├── Description (2-3 lignes)
├── Liste details (optionnel, 3-4 items)
└── CTA inline "En savoir plus"
```

**6 Features Cles ProspectHub:**
1. Gestion des Leads - Centralisation, scoring, suivi
2. Enrichissement - SIRET, contacts, donnees financieres
3. Automatisation - Workflows, sequences, relances
4. Integrations - CRM, email, outils existants
5. Analytics - Rapports, pipeline, ROI
6. Securite - RGPD, hebergement FR, chiffrement

### 3.3 PRICING Section

**Structure Transparente (anti-Salesforce):**
```
## Choisissez votre plan

[Toggle: Mensuel / Annuel (-20%)]

| Gratuit | Starter | Pro | Business |
| 0 EUR   | 29 EUR  | 79 EUR | Sur mesure |
| /mois   | /mois   | /mois  | Contactez-nous |

Features comparatif avec checks
FAQ inline (3-5 questions frequentes)

[CTA par plan]
```

**Differenciateurs:**
- Prix affiches clairement (pas "Contactez-nous" sauf Enterprise)
- Pas de frais caches
- Upgrade/downgrade facile
- Essai gratuit sans carte

### 3.4 TRUST BADGES Section

**Apres Hero (HubSpot-style):**
```
[Barre horizontale, fond subtil]

[Shield] RGPD Compliant | [Server] Heberge en France
[Clock] 99.9% Uptime   | [Headphones] Support Francais
```

**Metriques a Developper:**
- Nombre d'entreprises utilisatrices
- Prospects enrichis total
- Taux de succes enrichissement
- Note moyenne clients

**Logos Clients (quand disponibles):**
- Minimum 4 logos
- Industries variees
- Avec permission ecrite

### 3.5 CTA Section (Finale)

**Pattern Double CTA:**
```
## Pret a accelerer votre prospection?

Commencez gratuitement et voyez la difference en 5 minutes.

[Essai gratuit - 14 jours]  [Parler a un expert]

[Garantie] Pas de carte requise. Annulation a tout moment.
```

---

## 4. FOOTER STRUCTURE

### 4 Colonnes + Bottom Bar

```
PRODUIT              RESSOURCES           ENTREPRISE          LEGAL
├── Fonctionnalites  ├── Documentation    ├── A propos        ├── Mentions legales
├── Tarifs           ├── Centre d'aide    ├── Carrieres       ├── CGU
├── Integrations     ├── Blog             ├── Contact         ├── Confidentialite
├── Roadmap          ├── Guides           ├── Presse          ├── Cookies
└── API              └── Changelog        └── Partenaires     └── Securite

─────────────────────────────────────────────────────────────────────────
[Logo] (c) 2026 ProspectHub        [LinkedIn] [Twitter/X] [YouTube]
       Fait avec coeur en France
```

### Liens Obligatoires (Legal FR)
- Mentions legales (obligatoire)
- CGU/CGV
- Politique de confidentialite (RGPD)
- Gestion des cookies
- Page securite/certifications

---

## 5. /DOCS STRUCTURE

### Hierarchie Recommandee (Google SRE-style)

```
/docs
├── getting-started/
│   ├── quickstart (5 min setup)
│   ├── concepts (Leads, Credits, Enrichissement)
│   └── first-campaign (Tutorial)
│
├── features/
│   ├── prospecting/
│   │   ├── contact-enrichment
│   │   ├── company-discovery
│   │   └── list-building
│   ├── automation/
│   │   ├── email-sequences
│   │   ├── follow-up-rules
│   │   └── workflow-builder
│   └── analytics/
│       ├── campaign-reports
│       └── roi-tracking
│
├── integrations/
│   ├── crm-sync (HubSpot, Pipedrive)
│   ├── email-providers (Gmail, Outlook)
│   └── no-code (n8n, Make, Zapier)
│
├── api/
│   ├── authentication
│   ├── endpoints
│   └── webhooks
│
└── resources/
    ├── faq
    ├── changelog
    └── support
```

### Principes de Redaction Docs

1. **Titres orientes tache:** "Configurer votre premiere sequence" (pas "Sequences email")
2. **Format scannable:** Bullets, code inline, bold
3. **Exemples progressifs:** Basic -> Avance -> Real-world
4. **Self-contained:** Chaque page fonctionne seule
5. **Cross-links:** Liens vers related topics

### Elements UI Docs

- Sidebar collapsible avec sections
- Search bar (Cmd+K)
- Breadcrumbs
- Table of contents (right sidebar)
- Code blocks avec copy button
- Callout boxes (Tips, Warnings, Notes)
- Video embeds (optionnel)

---

## 6. /CAREERS STRUCTURE

### Hierarchie Recommandee (Dropbox-style)

```
/careers
├── overview
│   ├── Why ProspectHub
│   ├── Mission & Values
│   └── Remote-First Culture
│
├── engineering/
│   ├── software-engineer (IC1-IC5)
│   ├── frontend-engineer (IC1-IC5)
│   └── devops-engineer (IC1-IC4)
│
├── product/
│   ├── product-manager (IC2-IC5)
│   └── product-designer (IC2-IC5)
│
├── go-to-market/
│   ├── sales-development (IC1-IC4)
│   ├── account-executive (IC2-IC5)
│   └── customer-success (IC1-IC4)
│
└── resources/
    ├── compensation-philosophy
    ├── benefits-perks
    ├── career-growth-framework
    └── open-positions
```

### Framework de Competences (2 composantes)

**Composante 1: Level Expectations**
- Scope (taille projets)
- Impact (team, company, industry)
- Autonomy (niveau independance)

**Composante 2: Core Responsibilities (4 pilliers)**
- Results (40%): Delivery, qualite, velocity
- Direction (20%): Vision, strategie, decisions
- Talent (20%): Mentoring, hiring, team building
- Culture (20%): Valeurs, collaboration, communication

### Nomenclature Niveaux

| Niveau | Description | Annees Exp |
|--------|-------------|------------|
| IC1 | Junior | 0-2 ans |
| IC2 | Intermediate | 2-4 ans |
| IC3 | Senior | 4-6 ans |
| IC4 | Staff | 6-10 ans |
| IC5 | Principal | 10+ ans |
| M3 | Manager | First management |
| M4 | Senior Manager | Multiple teams |
| M5 | Director | Department |

---

## 7. CTAs ET TEXTES DE REFERENCE

### 7.1 CTAs Acquisition (Landing -> Signup)

| CTA | Usage | Variante |
|-----|-------|----------|
| Commencer gratuitement | Hero principal | Essai gratuit - 14 jours |
| Voir la demo | Hero secondaire | Decouvrir en 2 min |
| Consulter les tarifs | Pricing link | Comparer les forfaits |
| Parler a un expert | Enterprise | Contactez-nous |
| Demander une demo | B2B | Reserver un appel |

### 7.2 CTAs Engagement (In-App)

| CTA | Usage |
|-----|-------|
| En savoir plus | Liens documentation |
| Voir comment ca marche | Liens tutoriels |
| Commencer l'enrichissement | Action principale |
| Lancer ma premiere campagne | Onboarding |
| Connecter mon CRM | Integrations |

### 7.3 CTAs Trust-Building

| CTA | Usage |
|-----|-------|
| Lire les temoignages | Social proof |
| Voir les etudes de cas | B2B credibilite |
| Consulter notre securite | Conformite |
| Rejoindre +500 entreprises | FOMO positif |

### 7.4 Phrases Cles (Copywriting)

**Value Props:**
- "ProspectHub, c'est HubSpot moins la complexite, plus la conformite francaise."
- "Vos donnees prospects, toujours a jour, toujours conformes."
- "De la prospection au closing, sans changer d'outil."

**Objection Handlers:**
- "Pas de carte requise. Annulation a tout moment."
- "Setup en 5 minutes, sans l'aide de l'IT."
- "Support humain, en francais, sous 24h."

**Social Proof Templates:**
- "[X] entreprises francaises enrichissent leurs prospects avec ProspectHub"
- "[X]% de taux de succes sur l'enrichissement"
- "Note moyenne [X]/5 par nos utilisateurs"

---

## 8. FAQ STANDARD (13 Questions)

### Questions Prioritaires

1. **Qu'est-ce que ProspectHub?**
   ProspectHub est une plateforme d'enrichissement et de gestion de prospects concue pour les PME francaises. Elle centralise vos donnees clients, enrichit automatiquement les informations manquantes (SIRET, contacts, chiffre d'affaires), et vous aide a convertir plus efficacement.

2. **ProspectHub est-il gratuit?**
   Oui, nous proposons un plan gratuit avec [X] credits d'enrichissement par mois, sans limite de temps. Les fonctionnalites avancees sont disponibles dans nos plans payants a partir de [X] EUR/mois.

3. **Mes donnees sont-elles securisees?**
   Absolument. ProspectHub est 100% conforme RGPD. Vos donnees sont hebergees en France, chiffrees en transit et au repos, et ne sont jamais revendues a des tiers.

4. **Quelles integrations sont disponibles?**
   ProspectHub s'integre avec les principaux CRM (HubSpot, Pipedrive, Monday), outils email (Gmail, Outlook), et plateformes no-code (n8n, Make, Zapier). Plus de [X] integrations disponibles.

5. **Combien de temps pour demarrer?**
   5 minutes. Creez votre compte, importez vos premiers contacts, et commencez a enrichir. Aucune installation requise.

6. **Comment fonctionne l'enrichissement?**
   ProspectHub agrege plusieurs sources de donnees officielles (INSEE, Societe.com, LinkedIn, etc.) pour completer automatiquement les informations manquantes de vos prospects.

7. **Puis-je importer mes contacts existants?**
   Oui, importez vos contacts depuis CSV, Excel, ou directement depuis votre CRM. Nous detectons automatiquement les colonnes et enrichissons les donnees manquantes.

8. **Y a-t-il un support en francais?**
   Oui, notre equipe est basee en France et repond en francais sous 24h par email, chat, ou telephone.

9. **Quelle est la difference avec [concurrent]?**
   ProspectHub est concu specifiquement pour les PME francaises, avec des donnees sources francaises, une conformite RGPD native, et des prix accessibles sans engagement.

10. **Puis-je annuler a tout moment?**
    Oui, tous nos plans sont sans engagement. Vous pouvez upgrader, downgrader, ou annuler a tout moment depuis votre compte.

11. **Comment sont calcules les credits?**
    1 credit = 1 enrichissement de prospect. Les credits non utilises ne sont pas reportes au mois suivant. Les plans payants incluent [X] a [Y] credits selon le forfait.

12. **ProspectHub convient-il aux grandes entreprises?**
    Oui, notre plan Business offre des fonctionnalites avancees (SSO, API illimitee, support dedie) adaptees aux besoins des ETI et grands comptes.

13. **Comment contacter l'equipe?**
    Email: support@prospecthub.fr / Chat: disponible dans l'app / Tel: [numero] (du lundi au vendredi)

---

## 9. CHECKLIST IMPLEMENTATION

### Phase 1: Home Page (Critique)
- [ ] Enrichir Hero avec trust badges
- [ ] Ajouter section Trust (RGPD, hebergement FR)
- [ ] Enrichir Features avec descriptions detaillees
- [ ] Ajouter FAQ (minimum 10 questions)
- [ ] Implementer Footer 4 colonnes

### Phase 2: Pages Produit
- [ ] Enrichir /features avec use cases
- [ ] Enrichir /pricing avec FAQ inline
- [ ] Creer /integrations avec logos partenaires

### Phase 3: Ressources
- [ ] Creer /docs avec structure Getting Started
- [ ] Creer /docs/getting-started/quickstart
- [ ] Ajouter search functionality

### Phase 4: Entreprise
- [ ] Creer /about avec mission/values
- [ ] Creer /contact avec formulaire
- [ ] Creer /careers (si recrutement actif)

### Phase 5: Legal
- [ ] Creer /legal (mentions legales)
- [ ] Creer /privacy (politique confidentialite)
- [ ] Creer /terms (CGU)
- [ ] Implementer banner cookies

---

## 10. RESSOURCES DESIGN

### Palettes Couleurs Reference
- **HubSpot:** Orange #FF7A59, Navy #2D3E50
- **Salesforce:** Blue #00A1E0, Cloud #1798C1
- **ProspectHub:** Violet #7C3AED, Success #147A3A

### Typographie Reference
- **HubSpot:** Lexend Deca (headings), Nunito Sans (body)
- **Salesforce:** ITC Avant Garde Gothic
- **ProspectHub:** Inter (body), Cal Sans (headings optionnel)

### Icones
- Lucide React (coherent avec app)
- Simple Icons (logos marques)
- Pas d'emojis

### Images/Illustrations
- 3D illustrations (style Salesforce Astro)
- Screenshots produit (mockups)
- Photos equipe (si disponibles)
- Pas de stock photos generiques

---

**Document genere le 2026-12-07**  
**Maintenu par l'equipe ProspectHub**
