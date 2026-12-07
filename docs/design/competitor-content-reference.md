# Reference Contenu Concurrents - A Copier/Adapter

> Sources de contenu pour remplir les pages landing de ProspectHub.
> Les subagents vont fetcher ces URLs et extraire les textes.

## Sources a Analyser

### 1. HubSpot (https://www.hubspot.com)

**A extraire:**
- Structure footer (liens, sections)
- Phrases CTA landing page
- Ton de voix
- Structure sections pricing
- Textes features

**Pages cles:**
- /products/crm
- /pricing
- /features

---

### 2. Salesforce (https://www.salesforce.com)

**A extraire:**
- Structure footer enterprise
- Phrases CTA B2B
- Sections "Why Salesforce"
- Trust badges et social proof
- Textes security/compliance

**Pages cles:**
- /crm/what-is-crm
- /products/sales-cloud
- /company/trust

---

### 3. Google SRE (https://sre.google/sre-book/table-of-contents/)

**A extraire:**
- Structure documentation
- Organisation chapitres
- Style technique mais accessible
- Table des matieres

**Usage:** Inspirer la page /docs de ProspectHub

---

### 4. Dropbox Career Framework (https://dropbox.github.io/dbx-career-framework/)

**A extraire:**
- Structure page careers
- Descriptions de roles
- Niveaux de competences
- Presentation equipe

**Usage:** Inspirer la page /careers de ProspectHub

---

## Structure Footer Type SaaS

```
[Logo] [Tagline]

PRODUIT          RESSOURCES        ENTREPRISE        LEGAL
- Fonctionnalites - Documentation   - A propos        - CGV
- Tarifs          - Centre d'aide   - Carrieres       - Confidentialite
- Integrations    - Blog            - Contact         - Cookies
- Changelog       - Tutoriels       - Presse          - Securite
- API             - Webinars        - Partenaires     - RGPD

[Social Icons: LinkedIn, Twitter, GitHub]

(c) 2026 ProspectHub. Tous droits reserves.
Made with [heart] in France
```

---

## Phrases CTA Reutilisables

### Hero Section
- "Commencez gratuitement"
- "Essai gratuit 14 jours"
- "Pas de carte requise"
- "Voir la demo"
- "Parler a un expert"

### Features
- "Gagnez du temps sur..."
- "Automatisez vos..."
- "Centralisez vos..."
- "Visualisez vos..."

### Pricing
- "Le plan qui grandit avec vous"
- "Sans engagement"
- "Support inclus"
- "Mise a jour gratuite"

### Trust
- "+X entreprises nous font confiance"
- "Note X/5 sur G2"
- "RGPD compliant"
- "Donnees hebergees en France"

---

## Textes a Adapter pour ProspectHub

### A REMPLACER (FAUX actuellement)
- "Marie Dupont" -> Vrai client ou supprimer
- "TechStartup SAS" -> Vrai nom ou supprimer
- "150+ clients" -> Chiffre reel ou supprimer
- "500+ entreprises" -> Chiffre reel ou supprimer

### A GARDER (Verifiables)
- "+50 000 entreprises francaises" (base B2B)
- "SIRET + Pappers" (APIs reelles)
- "RLS PostgreSQL" (feature reelle)

---

## TODO Subagents

- [ ] Fetcher HubSpot footer structure
- [ ] Fetcher Salesforce CTA phrases
- [ ] Fetcher Google SRE docs structure
- [ ] Fetcher Dropbox careers structure
- [ ] Compiler textes par section
- [ ] Adapter au contexte CRM francais
