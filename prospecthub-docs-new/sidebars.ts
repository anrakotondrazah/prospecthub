import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  guideSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Demarrage',
      items: ['getting-started/onboarding', 'getting-started/navigation'],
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
  ],
  apiSidebar: [
    'api/overview',
    'api/authentication',
    'api/leads',
    'api/deals',
    'api/companies',
  ],
};

export default sidebars;
