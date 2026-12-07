# Google SRE - Structure Documentation Complète

**Source:** https://sre.google/  
**Date d'extraction:** 2026-12-07  
**Objectif:** Modéliser la page /docs de ProspectHub

---

## Navigation Principale

- **Home** (/)
- **Resources** (/resources/)
- **Books** (/books/)
- **Careers** (/careers/)
- **Cloud** (/cloud/)
- **Local** (/local/)
- **Prodcast** (/prodcast/)
- **Spotlight** (/spotlight/)

---

## LIVRES (4 ouvrages complets)

### 1. Site Reliability Engineering, 2nd Edition (NEW!)

**Éditeurs:** Betsy Beyer, Chris Jones, Christof Leng, David Huska, Jennifer Petoff, Niall Richard Murphy  
**Description:** Edition complètement réécrite explorant les pratiques SRE actuelles et leur évolution sur une décennie  
**Lien:** https://goo.gle/SREbook

---

### 2. Site Reliability Engineering (Édition Originale)

**Éditeurs:** Betsy Beyer, Chris Jones, Jennifer Petoff, Niall Richard Murphy  
**Description:** Travail fondateur expliquant l'engagement SRE tout au long du cycle de vie logiciel  
**Achat:** https://books.google.com/books?id=81UrjwEACAAJ  
**En ligne:** /sre-book/table-of-contents/

#### Table des Matières

**Part I: Introduction**
1. Introduction — Vue d'ensemble fondationnelle du Site Reliability Engineering
2. The Production Environment at Google, from the Viewpoint of an SRE — Perspective de l'infrastructure opérationnelle Google

**Part II: Principles**
3. Embracing Risk — Gestion des taux d'échec acceptables
4. Service Level Objectives — Définir et mesurer les objectifs de fiabilité
5. Eliminating Toil — Réduction du travail opérationnel manuel et répétitif
6. Monitoring Distributed Systems — Observabilité et suivi de la santé système
7. The Evolution of Automation at Google — Progression historique des pratiques d'automatisation
8. Release Engineering — Processus de déploiement et stratégies de versioning
9. Simplicity — Philosophie de conception pour des systèmes maintenables

**Part III: Practices**
10. Practical Alerting — Stratégies de notification efficaces
11. Being On-Call — Gestion de la rotation d'astreinte et responsabilités
12. Effective Troubleshooting — Méthodologies de diagnostic
13. Emergency Response — Procédures de gestion de crise
14. Managing Incidents — Coordination et résolution d'incidents
15. Postmortem Culture: Learning from Failure — Processus d'analyse sans reproche
16. Tracking Outages — Documentation et surveillance des pannes
17. Testing for Reliability — Approches d'assurance qualité
18. Software Engineering in SRE — Pratiques de développement pour la fiabilité
19. Load Balancing at the Frontend — Distribution du trafic côté utilisateur
20. Load Balancing in the Datacenter — Allocation interne des ressources
21. Handling Overload — Gestion de capacité et dégradation
22. Addressing Cascading Failures — Prévention des défaillances systémiques
23. Managing Critical State: Distributed Consensus for Reliability — Mécanismes de consensus
24. Distributed Periodic Scheduling with Cron — Orchestration des tâches planifiées
25. Data Processing Pipelines — Workflows batch et streaming
26. Data Integrity: What You Read Is What You Wrote — Garanties de cohérence
27. Reliable Product Launches at Scale — Stratégies de déploiement à grande échelle

**Part IV: Management**
28. Accelerating SREs to On-Call and Beyond — Formation et développement de carrière
29. Dealing with Interrupts — Changement de contexte et gestion des priorités
30. Embedding an SRE to Recover from Operational Overload — Récupération organisationnelle
31. Communication and Collaboration in SRE — Coordination d'équipe
32. The Evolving SRE Engagement Model — Structures organisationnelles

**Part V: Conclusions**
33. Lessons Learned from Other Industries — Perspectives de fiabilité inter-domaines
34. Conclusion — Synthèse et directions futures

**Appendices**
- Appendix A: Availability Table
- Appendix B: Best Practices for Production Services
- Appendix C: Example Incident State Document
- Appendix D: Example Postmortem
- Appendix E: Launch Coordination Checklist
- Appendix F: Example Production Meeting Minutes
- Bibliography — Sources référencées et lectures complémentaires

---

### 3. The Site Reliability Workbook

**Éditeurs:** Betsy Beyer, Niall Richard Murphy, David K. Rensin, Kent Kawahara, Stephen Thorne  
**Description:** Compagnon pratique avec exemples concrets et études de cas d'organisations majeures  
**Achat:** https://books.google.com/books?id=fElmDwAAQBAJ  
**En ligne:** /workbook/table-of-contents/

#### Table des Matières

**Introductory Material**
- Foreword I
- Foreword II
- Preface
- Chapter 1: How SRE Relates to DevOps

**Part I: Foundations**
*Principes SRE de base et frameworks de mesure*

- Chapter 2: Implementing SLOs
- Chapter 3: SLO Engineering Case Studies
- Chapter 4: Monitoring
- Chapter 5: Alerting on SLOs
- Chapter 6: Eliminating Toil
- Chapter 7: Simplicity

**Part II: Practices**
*Techniques opérationnelles et approches de conception système*

- Chapter 8: On-Call
- Chapter 9: Incident Response
- Chapter 10: Postmortem Culture: Learning from Failure
- Chapter 11: Managing Load
- Chapter 12: Introducing Non-Abstract Large System Design
- Chapter 13: Data Processing Pipelines
- Chapter 14: Configuration Design and Best Practices
- Chapter 15: Configuration Specifics
- Chapter 16: Canarying Releases

**Part III: Processes**
*Implémentation SRE au niveau organisationnel et équipe*

- Chapter 17: Identifying and Recovering from Overload
- Chapter 18: SRE Engagement Model
- Chapter 19: SRE: Reaching Beyond Your Walls
- Chapter 20: SRE Team Lifecycles
- Chapter 21: Organizational Change Management in SRE

**Conclusion & Appendices**
- Conclusion
- Appendix A: Example SLO Document
- Appendix B: Example Error Budget Policy
- Appendix C: Results of Postmortem Analysis
- Index
- About the Editors
- Colophon

---

### 4. Building Secure & Reliable Systems

**Auteurs:** Heather Adkins, Betsy Beyer, Paul Blankinship, Ana Oprea, Piotr Lewandowski, Adam Stubblefield  
**Description:** Intégration de la sécurité et de la fiabilité pour des systèmes de production évolutifs  
**Achat:** https://www.google.com/books/edition/Building_Secure_and_Reliable_Systems/Kn7UxwEACAAJ  
**En ligne:** https://google.github.io/building-secure-and-reliable-systems/raw/toc.html

---

## RESSOURCES PAR CATÉGORIE

### Formation & Cours

#### SRE Fundamentals Course
- **Fournisseur:** UplLimit/Google
- **Description:** Formation en ligne structurée sur les concepts fondamentaux SRE
- **URL:** https://uplimit.com/course/sre-fundamentals-with-google
- **Format:** Cours interactif en ligne

#### The Art of SLOs
- **Description:** Formation sur les Service Level Objectives
- **URL:** /resources/practices-and-processes/art-of-slos/
- **Format:** Module de formation en ligne

#### SRE Classroom: Distributed PubSub
- **Description:** Instruction pratique pour systèmes distribués
- **URL:** /classroom/distributed-pubsub/
- **Format:** Classe interactive en ligne

#### SRE Classroom: Distributed Image Server
- **Description:** Fondamentaux d'ingénierie système via architecture distribuée
- **URL:** /classroom/imageserver/
- **Format:** Classe interactive en ligne

---

### Service Level Objectives (SLO)

#### Implementing SLOs
- **Type:** Article
- **Description:** Guidance fondamentale sur l'implémentation SLO
- **URL:** https://sre.google/workbook/implementing-slos/

#### Alerting on SLOs
- **Type:** Article
- **Description:** Stratégies de surveillance et alerte basées sur les seuils SLO
- **URL:** /workbook/alerting-on-slos/

#### SLO Adoption and Usage in SRE
- **Type:** Article
- **Description:** Modèles d'adoption et guidance d'implémentation réels
- **URL:** /resources/practices-and-processes/slo-adoption-and-usage/

---

### Ingénierie Système

#### Introducing Non-Abstract Large System Design (NALSD)
- **Type:** Article
- **Description:** Principes fondamentaux pour l'architecture de systèmes à grande échelle
- **URL:** https://sre.google/workbook/non-abstract-design/

#### How to Design a Distributed System
- **Type:** Atelier vidéo
- **Description:** Techniques avancées pour l'architecture de systèmes distribués
- **URL:** https://www.youtube.com/watch?v=ohtqI3AHR0k

#### Google's Production Environment Tech Talk
- **Type:** Vidéo
- **Description:** Aperçu de l'infrastructure de production Google
- **URL:** https://www.youtube.com/watch?v=dhTVVWzpc4Q

#### How Container Clusters Like Kubernetes Change Operations
- **Type:** Vidéo
- **Description:** Impact de la conteneurisation sur les pratiques opérationnelles
- **URL:** https://www.usenix.org/conference/srecon15europe/program/presentation/burns

#### Distributed Consensus Algorithms for Extreme Reliability
- **Type:** Vidéo
- **Description:** Approches techniques pour atteindre consensus système et fiabilité
- **URL:** https://www.usenix.org/conference/srecon15europe/program/presentation/nolan

---

### Gestion d'Incidents

#### Anatomy of an Incident
- **Type:** Article
- **Description:** Framework pour comprendre la structure des incidents et la réponse
- **URL:** https://goo.gle/sre-aoai

#### Incident Metrics in SRE
- **Type:** Article
- **Description:** Mesure et analyse des données d'incidents pour l'amélioration
- **URL:** https://goo.gle/incident-metrics-in-sre

#### Incident Analysis
- **Type:** Vidéo
- **Description:** Techniques d'investigation post-incident et apprentissage
- **URL:** https://www.usenix.org/conference/srecon15/program/presentation/lueder

#### Managing Incidents
- **Type:** Article
- **Description:** Procédures opérationnelles pour la réponse aux incidents
- **URL:** https://www.usenix.org/publications/login/apr15/stribblehill

#### Postmortem Action Items: Plan the Work and Work the Plan
- **Type:** Article
- **Description:** Conversion des résultats de postmortem en améliorations actionnables
- **URL:** /pdf/login_spring17_09_lunney.pdf

---

### Machine Learning & Production

#### Machine Learning in Production
- **Type:** Article/Guide
- **Description:** Considérations de fiabilité pour systèmes ML à grande échelle
- **URL:** https://goo.gle/reliable-ml

#### Efficient Machine Learning Inference
- **Type:** Article
- **Description:** Stratégies d'optimisation pour le déploiement de modèles ML
- **URL:** https://goo.gle/efficient-ml-inference

#### Machine Learning at Scale
- **Type:** Vidéo/Événement live
- **Description:** Approches Google pour les opérations ML en production
- **URL:** https://www.oreilly.com/live-events/spotlight-on-data-machine-learning-in-production-at-google-scale-with-todd-underwood/0636920309208/0636920309192/

#### A Brief Guide to Running ML Systems in Production
- **Type:** Article
- **Description:** Pratiques essentielles pour opérationnaliser le machine learning
- **URL:** https://goo.gle/reliable-ml

#### AI Engineering Reliable Operations (NEW!)
- **Type:** Guide
- **Description:** Pratiques SRE pour systèmes de production AI/ML
- **URL:** /resources/practices-and-processes/ai-engineering-reliable-operations/

---

### Planification de Capacité & Gestion des Ressources

#### SRE Best Practices for Capacity Management
- **Type:** Article
- **Description:** Stratégies pour gérer la croissance et l'utilisation de l'infrastructure
- **URL:** /pdf/login_winter20_10_torres.pdf

#### Complexities of Capacity Management for Distributed Services
- **Type:** Vidéo
- **Description:** Défis techniques dans la planification de capacité distribuée
- **URL:** https://www.youtube.com/watch?v=pOo0oKNM9I8

#### Capacity Planning
- **Type:** Article
- **Description:** Concepts et méthodes fondamentaux de planification de capacité
- **URL:** https://www.usenix.org/publications/login/feb15/capacity-planning

#### Reliable Data Processing with Minimal Toil
- **Type:** Article
- **Description:** Atteindre l'efficacité dans les opérations intensives en données
- **URL:** https://goo.gle/reliable-data-processing-with-minimal-toil

---

### Toil & Automatisation

#### Why Heroism is Bad
- **Type:** Article
- **Description:** Défis de la résolution réactive de problèmes et charge d'astreinte
- **URL:** /resources/practices-and-processes/no-heroes/

#### Invent More, Toil Less
- **Type:** Article
- **Description:** Stratégies pour réduire le travail manuel via l'automatisation
- **URL:** /pdf/45765.pdf

#### Interrupt Reduction Projects
- **Type:** Article
- **Description:** Approches pour minimiser les interruptions opérationnelles
- **URL:** /pdf/45764.pdf

#### Reduce Toil Through Better Alerting
- **Type:** Article
- **Description:** Optimisation des alertes pour diminuer le travail manuel inutile
- **URL:** https://www.oreilly.com/ideas/reduce-toil-through-better-alerting

#### Being an On-Call Engineer: A Google SRE Perspective
- **Type:** Article
- **Description:** Pratiques d'astreinte et minimisation du fardeau de toil
- **URL:** https://www.usenix.org/publications/login/oct15/spadaccini

---

### Fiabilité & Résilience

#### (Un)Reliability Budgets: Finding Balance Between Innovation and Reliability
- **Type:** Article
- **Description:** Allocation des ressources de fiabilité pour permettre le développement de fonctionnalités
- **URL:** https://www.usenix.org/publications/login/aug15/roth

#### Error Budgets and Risks
- **Type:** Vidéo
- **Description:** Utilisation des budgets d'erreur pour les décisions de gestion des risques
- **URL:** https://www.usenix.org/conference/srecon15/program/presentation/alvidrez

#### The Calculus of Service Availability
- **Type:** Article
- **Description:** Frameworks mathématiques pour l'analyse de disponibilité
- **URL:** /pdf/calculus_of.pdf

#### Weathering the Unexpected
- **Type:** Article
- **Description:** Construction de systèmes résilients face aux défaillances inattendues
- **URL:** https://queue.acm.org/detail.cfm?id=2371516

#### Taming Chaos: Preparing for Your Next Incident
- **Type:** Article/Audio
- **Description:** Chaos engineering et préparation aux incidents
- **URL:** https://soundcloud.com/oreilly-radar/taming-chaos-preparing-for-your-next-incident

#### Product-Focused Reliability for SRE
- **Type:** Article/Guide
- **Description:** Alignement des pratiques de fiabilité avec les objectifs produit
- **URL:** /resources/practices-and-processes/product-focused-reliability-for-sre/

#### Measuring Reliability
- **Type:** Cours/Guide
- **Description:** Frameworks et métriques pour l'évaluation de la fiabilité
- **URL:** /resources/practices-and-processes/measuring-reliability/

#### System Theoretic Process Analysis (STPA)
- **Type:** Méthodologie
- **Description:** Framework d'analyse de sécurité pour systèmes complexes
- **URL:** /resources/practices-and-processes/stpa/

---

### Gestion de Changement & Déploiement

#### Case Studies in Infrastructure Change Management
- **Type:** Article
- **Description:** Exemples réels de gestion des modifications d'infrastructure
- **URL:** /resources/practices-and-processes/infrastructure-change-management/

#### Creating a Production Launch Plan
- **Type:** Article
- **Description:** Vérification pré-lancement et stratégies de déploiement
- **URL:** /resources/practices-and-processes/production-launch-planning/

#### Making "Push on Green" a Reality
- **Type:** Article
- **Description:** Pratiques de vérification de déploiement automatisées
- **URL:** https://www.usenix.org/publications/login/october-2014-vol-39-no-5/making-push-green-reality

#### Continuous Pipelines at Google
- **Type:** Vidéo
- **Description:** Conception et automatisation de pipeline CI/CD
- **URL:** https://www.usenix.org/conference/srecon15europe/program/presentation/dennison

#### Canary Analysis Service
- **Type:** Article
- **Description:** Vérification de déploiement via rollouts contrôlés
- **URL:** /pdf/canary_analysis.pdf

---

### Sécurité & Opérations

#### BeyondCorp: A New Approach to Enterprise Security
- **Type:** Article
- **Description:** Modèle de sécurité sans périmètre pour environnements d'entreprise
- **URL:** https://www.usenix.org/publications/login/dec14/ward

#### The Cybersecurity Canon Hall of Famers
- **Type:** Article
- **Description:** Reconnaissance des travaux et auteurs influents en sécurité
- **URL:** https://www.paloaltonetworks.com/blog/2018/05/announcing-the-2018-cybersecurity-canon-hall-of-famers/

---

### Entreprise & Organisation

#### Enterprise Roadmap to SRE
- **Type:** Article
- **Description:** Chemin d'implémentation pour l'adoption SRE à échelle entreprise
- **URL:** /resources/practices-and-processes/enterprise-roadmap-to-sre/

#### Cloud CRE Production Maturity Assessment
- **Type:** Article
- **Description:** Framework de maturité pour systèmes de production cloud
- **URL:** /pdf/cloud-cre-production-maturity-assessment.pdf

#### Training Site Reliability Engineers: What Your Organization Needs
- **Type:** Article
- **Description:** Développement de programmes de formation et développement SRE
- **URL:** https://goo.gle/sre-training-guide

#### Hiring Site Reliability Engineers
- **Type:** Article
- **Description:** Stratégies de recrutement et évaluation des compétences
- **URL:** https://www.usenix.org/publications/login/june15/hiring-site-reliability-engineers

#### SRE As A Team Sport
- **Type:** Article
- **Description:** Approches collaboratives de la pratique SRE
- **URL:** https://www.oreilly.com/content/sre-as-a-team-sport/

#### A Case Study in Community-Driven Software Adoption
- **Type:** Article
- **Description:** Stratégies d'adoption de logiciels organisationnels
- **URL:** /resources/practices-and-processes/community-driven-software-adoption/

---

### Cloud & Migration

#### Practical Guide to Cloud Migration
- **Type:** Livre/Guide
- **Description:** Planification et exécution de stratégies de migration
- **URL:** https://goo.gle/cloud-migration-guide

#### Multi-Single-Tenant Architectures in Cloud
- **Type:** Article
- **Description:** Modèles architecturaux pour déploiements cloud
- **URL:** https://www.oreilly.com/content/multi-single-tenant-architectures-in-cloud/

---

### Applications Mobile

#### Engineering Reliable Mobile Applications
- **Type:** Article
- **Description:** Stratégies pour développer des applications mobiles natives résilientes
- **URL:** https://goo.gle/reliable-mobile-applications

---

### Systèmes Distribués & Infrastructure

#### Reliable Cron Across the Planet
- **Type:** Article
- **Description:** Planification et exécution distribuées à grande échelle
- **URL:** https://queue.acm.org/detail.cfm?id=2745840

#### 10 Years of Crashing Google
- **Type:** Vidéo
- **Description:** Analyse historique des incidents majeurs de Google
- **URL:** https://www.usenix.org/conference/lisa15/conference-program/presentation/krishnan

#### Bad Machinery—Managing Interrupts Under Load
- **Type:** Vidéo
- **Description:** Gestion de la charge opérationnelle et des interruptions
- **URL:** https://www.usenix.org/conference/srecon15europe/program/presentation/oconnor

#### Keys to SRE
- **Type:** Vidéo
- **Description:** Principes fondamentaux du Site Reliability Engineering
- **URL:** https://www.usenix.org/conference/srecon14/technical-sessions/presentation/keys-sre

#### PostOps: A Non-Surgical Tale of Software, Fragility, and Reliability
- **Type:** Vidéo
- **Description:** Analyse de la fiabilité logicielle et de la fragilité système
- **URL:** https://www.usenix.org/conference/lisa13/technical-sessions/plenary/underwood

#### The System Engineering Side of Site Reliability Engineering
- **Type:** Article
- **Description:** Pratiques d'ingénierie système dans le contexte SRE
- **URL:** https://www.usenix.org/publications/login/june15/hixson

---

### Ressources Générales & Communauté

#### How to Get Started with Site Reliability Engineering
- **Type:** Article
- **Description:** Introduction et guidance fondamentale pour l'adoption SRE
- **URL:** https://www.oreilly.com/ideas/how-to-get-started-with-site-reliability-engineering-sre

#### SRE YouTube Playlist
- **Type:** Collection vidéo
- **Description:** Contenu vidéo SRE organisé
- **URL:** https://www.youtube.com/playlist?list=PLIivdWyY5sqJrKl7D2u-gmis8h9K66qoj

#### USENIX SREcon Conferences
- **Type:** Conférences/Événements
- **Description:** Série de conférences SRE de référence du secteur
- **URL:** https://www.usenix.org/conferences/byname/925

#### SRE Video Gallery (NEW!)
- **Type:** Collection vidéo
- **Description:** Bibliothèque vidéo éducative SRE complète
- **URL:** /resources/videos/

#### Prodcast
- **Type:** Podcast
- **Description:** Podcast SRE et systèmes de production
- **URL:** /prodcast/

#### Spotlight
- **Type:** Collection de ressources
- **Description:** Articles vedettes et explorations approfondies
- **URL:** /spotlight/

---

## SECTIONS SPÉCIALES

### Museum of Borgmon Abstract Art (MOBAA)

**Description:** Galerie éducative explorant les architectures complexes de monitoring

- **Overview:** /mobaa/
- **2024 Gallery:** /mobaa/2024/
- **2022 Gallery:** /mobaa/2022/
- **2020 Gallery (Frayed):** /mobaa/frayed/
- **Vector Methods:** /mobaa/methods/

---

### Prodverbs

**Description:** Aphorismes et principes pour les systèmes de production  
**URL:** /prodverbs/

---

### Vingtième Anniversaire

**Description:** Collection rétrospective et évolution des pratiques SRE

- **Overview:** /20/
- **Twenty Years of SRE Lessons Learned:** https://goo.gle/sre-20-ll

---

### Ask an SRE at Next '26

**Description:** Session Q&A avec les ingénieurs SRE Google  
**URL:** /next26/

---

## TAGS & FILTRES DISPONIBLES

Les ressources sont organisées selon les tags suivants:

- **SLO** (Service Level Objectives)
- **Training** (Formation)
- **NALSD** (Non-Abstract Large System Design)
- **Systems Engineering** (Ingénierie Système)
- **Program Management** (Gestion de Programme)
- **Incident Management** (Gestion d'Incidents)
- **Enterprise** (Entreprise)
- **Security** (Sécurité)
- **Distributed Systems** (Systèmes Distribués)
- **Capacity Planning** (Planification de Capacité)
- **Toil** (Travail Manuel Répétitif)
- **Machine Learning** (Apprentissage Automatique)
- **Software Development** (Développement Logiciel)

---

## INSIGHTS POUR PROSPECTHUB /DOCS

### Points Clés d'Organisation

1. **Hiérarchie à 3 niveaux:**
   - Navigation principale (8 sections max)
   - Catégories thématiques (12-15 catégories)
   - Ressources individuelles

2. **Mix de formats:**
   - Livres complets avec TOC détaillée
   - Articles/guides courts
   - Vidéos/podcasts
   - Cours interactifs
   - Collections/galeries

3. **Mise en avant du nouveau contenu:**
   - Badge "NEW!" sur contenu récent
   - Section "Latest Resources" sur page d'accueil

4. **Multiple points d'entrée:**
   - Par type (Books, Resources, Training)
   - Par thème (SLO, ML, Incidents)
   - Par format (Videos, Articles, Courses)

5. **Progressivité pédagogique:**
   - Introduction → Principles → Practices → Management → Conclusions
   - "Getting Started" vers contenu avancé

6. **Sections spéciales engageantes:**
   - MOBAA (gamification de l'apprentissage)
   - Prodverbs (principes mémorisables)
   - Classroom (pratique interactive)

### Recommandations pour ProspectHub

1. Créer une **navigation principale simple** (6-8 sections max)
2. Organiser par **cas d'usage** plutôt que par technologie
3. Badge **"Nouveau"** sur contenu récent (< 30 jours)
4. Section **"Getting Started"** pour nouveaux utilisateurs
5. **Table des matières interactive** pour guides longs
6. **Filtres par tags** (rôle, niveau, fonctionnalité)
7. **Estimation du temps** de lecture/visionnage
8. **Progression tracking** (lu/non lu)
9. **Ressources associées** en bas de page
10. **Search functionality** puissante avec preview
