import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  guideSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Demarrage',
      items: [
        'getting-started/onboarding',
        'getting-started/navigation',
        'getting-started/quick-start',
        'getting-started/first-lead',
        'getting-started/first-campaign',
        'getting-started/team-setup',
        'getting-started/import-data',
        'getting-started/customize-pipeline',
      ],
    },
    {
      type: 'category',
      label: 'Fonctionnalites',
      items: [
        'features/dashboard',
        'features/leads',
        'features/deals',
        'features/companies',
        'features/campaigns',
        'features/automations',
        'features/forms',
        'features/inbox',
        'features/reports',
        'features/meetings',
        'features/products',
        'features/tasks',
        'features/tickets',
        'features/knowledge-base',
        'features/documents',
        'features/base-entreprises',
        'features/lists',
        'features/sequences',
        'features/templates',
      ],
    },
    {
      type: 'category',
      label: 'Parametres',
      items: [
        'settings/account',
        'settings/organization',
        'settings/integrations',
        'settings/users',
        'settings/billing',
        'settings/security',
      ],
    },
    {
      type: 'category',
      label: 'Guides',
      items: [
        'guides/guide-debutant-crm',
        'guides/checklist-qualification-leads',
        'guides/roi-enrichissement',
      ],
    },
    'faq',
  ],
  apiSidebar: [
    'api/overview',
    'api/authentication',
    {
      type: 'category',
      label: 'Ressources',
      items: [
        'api/leads',
        'api/deals',
        'api/companies',
        'api/campaigns',
        'api/automations',
        'api/forms',
        'api/tasks',
        'api/users',
      ],
    },
    {
      type: 'category',
      label: 'Avance',
      items: [
        'api/webhooks',
        'api/rate-limits',
        'api/errors',
      ],
    },
  ],
  helpSidebar: [
    {
      type: 'category',
      label: 'Premiers pas',
      collapsed: false,
      items: [
        'help/premiers-pas/creer-compte',
        'help/premiers-pas/configurer-espace',
      ],
    },
    {
      type: 'category',
      label: 'Gestion des contacts',
      items: [
        'help/contacts/importer-csv',
        'help/contacts/creer-lead',
      ],
    },
    {
      type: 'category',
      label: 'Campagnes',
      items: [
        'help/campagnes/creer-campagne',
        'help/campagnes/variables-personnalisation',
      ],
    },
    {
      type: 'category',
      label: 'Automatisation',
      items: [
        'help/automatisation/creer-workflow',
        'help/automatisation/declencheurs',
      ],
    },
    {
      type: 'category',
      label: 'Pipeline commercial',
      items: [
        'help/pipeline/gerer-deals',
        'help/pipeline/personnaliser-pipeline',
      ],
    },
    {
      type: 'category',
      label: 'Rapports et analyses',
      items: [
        'help/rapports/creer-rapport',
        'help/rapports/creer-dashboard',
      ],
    },
    {
      type: 'category',
      label: 'Integrations',
      items: [
        'help/integrations/connecter-gmail',
        'help/integrations/connecter-google-calendar',
      ],
    },
    {
      type: 'category',
      label: 'Securite et conformite',
      items: [
        'help/securite/rgpd-conformite',
        'help/securite/gerer-consentement',
      ],
    },
  ],
};

export default sidebars;
