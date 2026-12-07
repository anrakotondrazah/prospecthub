# Content Structure Analysis: Google SRE Book & Dropbox Career Framework

**Date**: 2026-12-07  
**Purpose**: Recommendations pour /docs et /careers de ProspectHub

---

## 1. Google SRE Book - Documentation Structure Analysis

### Navigation Hierarchy
- **Part-based structure** avec 5 sections majeures
- Progression logique: Introduction → Principles → Practices → Management → Conclusions
- 34 chapitres groupes par themes (2-9 chapitres par partie)

### Organisational Patterns
1. **Progressive complexity model**: du "quoi" vers le "pourquoi" vers le "comment"
2. **Dual access patterns**: Menu navigation + Table des matieres expandue
3. **Self-contained chapters**: Chaque chapitre fonctionne independamment
4. **Appendices separees**: Templates et checklists places en fin pour lookup rapide

### Visual Design Elements
- Numerotation hierarchique claire (Parts romains, Chapters numeriques)
- Structure URL consistante: `/sre-book/[topic-slug]/`
- Branding Google logo en haut
- Distinction typographique forte entre part headers (bold) et chapitres

### Key UX Patterns
- Multiple entry points selon behavior user (scan vs sequential)
- Cross-referencing entre chapitres
- Clear categorization labels pour navigation memory
- Scaffolding: fondations conceptuelles avant scenarios avances

---

## 2. Dropbox Career Framework - Structure Analysis

### Navigation & Organization
- **Hierarchical menu structure** avec Overview + 8 career paths
- Sections expandables pour chaque track (IC1-IC7, M3-M7)
- Menu hamburger (mobile responsive)

### Career Tracks Structure
8 tracks distincts:
- **IC tracks**: SWE (IC1-IC7), QE (IC2-IC5), SDET (IC2-IC5), SRE (IC1-IC7), MLE (IC1-IC5), DE (IC1-IC5), SE (IC2-IC6), TPM (IC1-IC6)
- **Management track**: Engineering Manager (M3-M7)
- Nomenclature claire IC vs M

### Content Hierarchy (3 tiers)
1. Role categories (SWE, QE, etc.)
2. Specific levels (IC1→IC7)
3. Supporting appendices (Promotion Principles, Glossary, Values)

### Competencies Display
**Two-component model**:
- Level Expectations (scope, reach, impact levers)
- Core and Craft Responsibilities (Results, Direction, Talent, Culture + technical capabilities)

### UX Elements
- Hyperlinked navigation pour acces rapide
- Mobile responsive design
- Sequential numbering pour progression visuelle
- Textual organization (pas de charts dans index)

---

## 3. Recommandations pour /docs ProspectHub

### Structure de Navigation Recommandee

```
/docs
├── Getting Started
│   ├── Quickstart (5 min setup)
│   ├── Core Concepts
│   └── First Campaign
├── Core Features
│   ├── Prospecting
│   │   ├── Contact Enrichment
│   │   ├── Company Discovery
│   │   └── List Building
│   ├── Automation
│   │   ├── Email Sequences
│   │   ├── Follow-up Rules
│   │   └── Workflow Builder
│   ├── Analytics
│   │   ├── Campaign Reports
│   │   ├── Contact Insights
│   │   └── ROI Tracking
│   └── Integrations
│       ├── CRM Sync
│       ├── Email Providers
│       └── API Reference
├── Advanced Usage
│   ├── Multi-tenant Setup
│   ├── Custom Workflows
│   ├── API Development
│   └── Security & Compliance
├── Team Management
│   ├── User Roles
│   ├── Workspace Settings
│   └── Billing & Plans
└── Resources
    ├── Video Tutorials
    ├── API Reference
    ├── Changelog
    └── Support
```

### Principes d'Organisation (inspire SRE Book)

1. **Progressive Disclosure**
   - Getting Started: 3 pages maximum, focus time-to-value
   - Core Features: Group par user journey (Prospect → Automate → Analyze)
   - Advanced: Techniques avancees apres maitrise des bases

2. **Dual Access Pattern**
   - Sidebar navigation (hierarchique)
   - Search bar en haut (keyword lookup)
   - Breadcrumbs pour contexte

3. **Self-Contained Pages**
   - Chaque page standalone avec links vers related topics
   - Code examples inline avec copy button
   - Next steps call-to-action en bas de page

4. **Visual Hierarchy**
   ```
   # Page Title (H1)
   Brief description (1-2 sentences)
   
   ## Section (H2)
   Content with inline code, screenshots
   
   ### Subsection (H3)
   Detailed steps
   
   > Callout boxes: Tips, Warnings, Notes
   
   ## Related Topics
   - Link to Feature X
   - Link to API Reference
   ```

### Design Elements a Implementer

1. **Navigation Sidebar**
   - Collapsible sections
   - Active page highlighted
   - Progress indicators (Getting Started: 1/3 complete)

2. **Page Structure**
   - Sticky header avec breadcrumbs
   - On-this-page TOC (right sidebar)
   - Edit this page (GitHub link)

3. **Code Examples**
   ```tsx
   // Multiple language tabs
   [TypeScript] [Python] [cURL]
   
   // Copy button en haut a droite
   // Syntax highlighting
   // Line numbers pour long examples
   ```

4. **Interactive Elements**
   - Live API playground (try it now)
   - Video embeds (Loom, YouTube)
   - Collapsible FAQ sections

5. **Search Experience**
   - Algolia DocSearch ou similar
   - Shortcuts: Cmd+K / Ctrl+K
   - Instant results avec context preview

### Content Writing Guidelines

1. **Task-Oriented Titles**
   - ✅ "Set up your first email sequence"
   - ❌ "Email Sequences Overview"

2. **Scannable Format**
   - Bullet points pour steps
   - Bold key terms
   - Code inline pour commands/params

3. **Progressive Examples**
   - Basic example first
   - Advanced variations below
   - Real-world use case scenarios

4. **Versioning**
   - Version selector (v1.0, v2.0)
   - Deprecation notices
   - Migration guides

---

## 4. Recommandations pour /careers ProspectHub

### Structure de Navigation Recommandee

```
/careers
├── Overview
│   ├── Why ProspectHub
│   ├── Our Mission & Values
│   └── Remote-First Culture
├── Engineering
│   ├── Software Engineer IC1-IC5
│   ├── Frontend Engineer IC1-IC5
│   ├── Backend Engineer IC1-IC5
│   ├── DevOps Engineer IC1-IC4
│   └── Engineering Manager M3-M6
├── Product & Design
│   ├── Product Manager IC2-IC5
│   ├── Product Designer IC2-IC5
│   └── UX Researcher IC2-IC4
├── Go-to-Market
│   ├── Sales Development IC1-IC4
│   ├── Account Executive IC2-IC5
│   ├── Customer Success IC1-IC4
│   └── Marketing IC2-IC5
├── Operations
│   ├── Operations Manager IC2-IC4
│   ├── Finance & Accounting IC1-IC4
│   └── People Ops IC2-IC4
└── Resources
    ├── Compensation Philosophy
    ├── Benefits & Perks
    ├── Career Growth Framework
    └── Open Positions
```

### Principes d'Organisation (inspire Dropbox Framework)

1. **Role-Based Tracks**
   - Separations claires: Engineering, Product, GTM, Ops
   - IC levels (Individual Contributor): IC1 → IC5
   - Management levels: M3 → M6
   - Clear progression paths

2. **Competency Framework (2 components)**

   **Component 1: Level Expectations**
   - Scope: Taille/complexite des projets
   - Impact: Reach (team, company, industry)
   - Autonomy: Independence level

   **Component 2: Core Responsibilities** (4 pillars)
   - **Results**: Delivery, quality, velocity
   - **Direction**: Vision, strategy, decision-making
   - **Talent**: Mentoring, hiring, team building
   - **Culture**: Values, collaboration, communication

3. **Role-Specific Craft Skills**
   - Engineering: Architecture, code quality, technical leadership
   - Product: User research, roadmap, metrics
   - Sales: Pipeline management, closing, relationship building

### Page Structure Template

```markdown
# Software Engineer IC3

## Level Expectations

### Scope
- Owns 1-2 medium complexity features end-to-end
- Works across frontend and backend within defined boundaries
- Collaborates with 3-5 team members regularly

### Impact
- Team-level impact (10-15 people)
- Delivers features that improve 1-2 key product metrics
- Reduces technical debt in owned domain

### Autonomy
- Self-directed within sprint scope
- Requires guidance on cross-team dependencies
- Escalates blockers proactively

## Core Responsibilities

### Results (40%)
- Ships features on time with <5% bug rate
- Writes comprehensive tests (80%+ coverage)
- Participates in on-call rotation effectively

### Direction (20%)
- Contributes to technical design discussions
- Proposes incremental improvements to codebase
- Documents architectural decisions

### Talent (20%)
- Mentors IC1-IC2 engineers
- Conducts technical interviews
- Gives constructive code review feedback

### Culture (20%)
- Lives ProspectHub values daily
- Shares knowledge via docs/demos
- Fosters inclusive team environment

## Craft Skills (Engineering)

### Technical Execution
- Proficient in React, TypeScript, Node.js
- Understands PostgreSQL performance tuning
- Writes secure, scalable APIs

### Code Quality
- Maintains consistent code style
- Refactors legacy code incrementally
- Implements observability (logs, metrics)

### Collaboration
- Clear technical communication in writing
- Participates in RFCs and design reviews
- Partners effectively with Product/Design

## Compensation Range
$80,000 - $120,000 (adjusted for location)

## Career Path
← IC2 Software Engineer | IC4 Senior Software Engineer →
```

### Design Elements a Implementer

1. **Visual Progression**
   ```
   IC1 → IC2 → IC3 → IC4 → IC5
                ↓
               M3 (Manager)
   ```
   - Interactive diagram montrant paths
   - Hover pour voir requirements

2. **Comparison View**
   - Toggle entre levels (IC2 vs IC3)
   - Highlight differences en couleur
   - Side-by-side table

3. **Skills Matrix**
   ```
   | Skill               | IC1 | IC2 | IC3 | IC4 | IC5 |
   |---------------------|-----|-----|-----|-----|-----|
   | System Design       | -   | ◐   | ●   | ●   | ●   |
   | Mentorship          | -   | -   | ◐   | ●   | ●   |
   | Technical Strategy  | -   | -   | -   | ◐   | ●   |
   
   Legend: - None, ◐ Developing, ● Expected
   ```

4. **Promotion Checklist**
   - [ ] Demonstrated scope for 2+ quarters
   - [ ] Manager sponsorship
   - [ ] Peer feedback (360 review)
   - [ ] Portfolio of work artifacts

5. **Real Examples Section**
   - "IC3 → IC4 Promotion Story: Sarah's Journey"
   - Anonymized but realistic scenarios
   - Specific artifacts/projects referenced

### Interactive Features

1. **Self-Assessment Tool**
   - Quiz: "What level am I?"
   - Maps responses to framework levels
   - Generates development plan

2. **Skills Gap Analysis**
   - Current level vs target level
   - Identifies missing competencies
   - Recommends learning resources

3. **Career Simulator**
   - Input: Current role, years experience
   - Output: Projected timeline to next level
   - Assumptions made transparent

### Content Writing Guidelines

1. **Specific Over Generic**
   - ✅ "Ships 2-3 medium features per quarter with <5% post-release bugs"
   - ❌ "Delivers quality work consistently"

2. **Observable Behaviors**
   - ✅ "Conducts 3+ code reviews per week with constructive feedback"
   - ❌ "Is a good team player"

3. **Quantified Expectations**
   - ✅ "Mentors 1-2 junior engineers weekly"
   - ❌ "Helps others grow"

4. **Inclusive Language**
   - Avoid gender pronouns (use they/them or role names)
   - No cultural idioms (non-native speakers)
   - Define acronyms on first use

---

## 5. Implementation Priorities

### Phase 1: /docs MVP (Week 1-2)
1. Set up Nextra or Docusaurus
2. Create Getting Started (3 pages)
3. Document 3 core features
4. Add search functionality
5. Deploy on Vercel

### Phase 2: /docs Full Launch (Week 3-4)
1. Complete all Core Features sections
2. Add video tutorials
3. Build API playground
4. Implement versioning
5. Add analytics (Plausible/PostHog)

### Phase 3: /careers MVP (Week 5-6)
1. Write Overview + Values page
2. Define Engineering levels (IC1-IC5)
3. Create 1 detailed role page template
4. Add compensation philosophy
5. Link to Ashby/Lever ATS

### Phase 4: /careers Full Launch (Week 7-8)
1. Complete all role tracks
2. Build progression visualizer
3. Add self-assessment tool
4. Create promotion guidelines
5. Publish to careers.prospecthub.com

---

## 6. Stack Recommendations

### Documentation Site (/docs)
- **Framework**: Nextra (Next.js-based, RSC support)
- **Search**: Algolia DocSearch (free for open-source)
- **Analytics**: Plausible (privacy-friendly)
- **Hosting**: Vercel (auto-deploy on main branch)
- **Feedback**: Canny widget (feature requests)

### Careers Site (/careers)
- **Framework**: Next.js 15 App Router
- **CMS**: Notion API (edit frameworks in Notion)
- **Components**: shadcn/ui (consistent with app)
- **Forms**: React Hook Form + Zod
- **ATS Integration**: Ashby API or Lever API

### Shared Infrastructure
- **Design System**: ProspectHub UI Kit (glass theme)
- **Icons**: Lucide React (no Bootstrap Icons)
- **Animations**: Framer Motion (subtle, iOS-style)
- **Fonts**: Inter (body), Cal Sans (headings)
- **Colors**: ProspectHub brand palette (from Tailwind config)

---

## 7. Success Metrics

### /docs KPIs
- Time to first success: <10 min (Getting Started completion)
- Search CTR: >60% (users find answers)
- Pages per session: >3 (engaged browsing)
- Feedback score: >4.5/5 (helpful rating)
- Support ticket reduction: -30% (self-service)

### /careers KPIs
- Application conversion: 15%+ (page visit → apply)
- Average time on page: >3 min (thorough reading)
- Internal referral rate: 40%+ (employees share)
- Role clarity score: >4.5/5 (candidate survey)
- Diversity of applicants: Track demographics

---

## 8. References

- Google SRE Book ToC: https://sre.google/sre-book/table-of-contents/
- Dropbox Career Framework: https://dropbox.github.io/dbx-career-framework/
- HubSpot Documentation: https://developers.hubspot.com/docs (best-in-class example)
- Stripe API Docs: https://stripe.com/docs (interactive playground reference)
- GitLab Handbook: https://handbook.gitlab.com/handbook/ (radical transparency)

---

**Next Action**: Review recommendations avec l'equipe, prioriser /docs vs /careers selon business needs immediats (onboarding users vs hiring talent).
