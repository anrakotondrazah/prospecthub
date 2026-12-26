-- Migration 031: RBAC Implementation Complete
-- Date: 2026-12-26
-- Purpose: Implement RBAC (Role-Based Access Control) with:
--   1. check_permission() function
--   2. Seed all permissions
--   3. Assign permissions to roles
--   4. Update RLS policies to use check_permission()
-- IDEMPOTENT: Safe to run multiple times

-- =============================================
-- 1. FONCTION check_permission()
-- =============================================
-- Verifie si un utilisateur a une permission specifique via son role

CREATE OR REPLACE FUNCTION check_permission(
  p_user_id UUID,
  p_permission_code VARCHAR
) RETURNS BOOLEAN AS $$
DECLARE
  v_has_permission BOOLEAN := FALSE;
BEGIN
  -- Verifier si le user a cette permission via son role
  SELECT EXISTS (
    SELECT 1
    FROM profiles p
    JOIN role_permissions rp ON rp.role_id = p.role_id
    JOIN permissions perm ON perm.id = rp.permission_id
    WHERE p.id = p_user_id
    AND perm.code = p_permission_code
    AND rp.granted = true
  ) INTO v_has_permission;

  RETURN v_has_permission;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- Fonction helper pour verifier si user est owner
CREATE OR REPLACE FUNCTION is_org_owner(p_user_id UUID) RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM profiles WHERE id = p_user_id AND is_owner = true
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- Fonction helper pour obtenir l'org_id d'un user
CREATE OR REPLACE FUNCTION get_user_org_id(p_user_id UUID) RETURNS INT AS $$
BEGIN
  RETURN (SELECT organization_id FROM profiles WHERE id = p_user_id);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- =============================================
-- 2. SEED PERMISSIONS
-- =============================================
-- Structure: module.action (ex: leads.view, leads.delete)

-- Vider et re-seeder les permissions (safe car ON CONFLICT)
INSERT INTO permissions (code, module, action, name, description, category) VALUES
-- LEADS
('leads.view', 'leads', 'view', 'Voir les leads', 'Permet de consulter la liste et les details des leads', 'crm'),
('leads.create', 'leads', 'create', 'Creer des leads', 'Permet de creer de nouveaux leads', 'crm'),
('leads.edit', 'leads', 'edit', 'Modifier les leads', 'Permet de modifier les informations des leads', 'crm'),
('leads.delete', 'leads', 'delete', 'Supprimer des leads', 'Permet de supprimer des leads', 'crm'),
('leads.export', 'leads', 'export', 'Exporter les leads', 'Permet d exporter les leads en CSV/Excel', 'crm'),
('leads.import', 'leads', 'import', 'Importer des leads', 'Permet d importer des leads depuis un fichier', 'crm'),
('leads.assign', 'leads', 'assign', 'Assigner des leads', 'Permet d assigner des leads a d autres utilisateurs', 'crm'),

-- COMPANIES
('companies.view', 'companies', 'view', 'Voir les entreprises', 'Permet de consulter les entreprises', 'crm'),
('companies.create', 'companies', 'create', 'Creer des entreprises', 'Permet de creer des entreprises', 'crm'),
('companies.edit', 'companies', 'edit', 'Modifier les entreprises', 'Permet de modifier les entreprises', 'crm'),
('companies.delete', 'companies', 'delete', 'Supprimer des entreprises', 'Permet de supprimer des entreprises', 'crm'),

-- DEALS
('deals.view', 'deals', 'view', 'Voir les deals', 'Permet de consulter les opportunites commerciales', 'crm'),
('deals.create', 'deals', 'create', 'Creer des deals', 'Permet de creer des opportunites', 'crm'),
('deals.edit', 'deals', 'edit', 'Modifier les deals', 'Permet de modifier les opportunites', 'crm'),
('deals.delete', 'deals', 'delete', 'Supprimer des deals', 'Permet de supprimer des opportunites', 'crm'),

-- CONTACTS
('contacts.view', 'contacts', 'view', 'Voir les contacts', 'Permet de consulter les contacts', 'crm'),
('contacts.create', 'contacts', 'create', 'Creer des contacts', 'Permet de creer des contacts', 'crm'),
('contacts.edit', 'contacts', 'edit', 'Modifier les contacts', 'Permet de modifier les contacts', 'crm'),
('contacts.delete', 'contacts', 'delete', 'Supprimer des contacts', 'Permet de supprimer des contacts', 'crm'),

-- TASKS
('tasks.view', 'tasks', 'view', 'Voir les taches', 'Permet de consulter les taches', 'productivity'),
('tasks.create', 'tasks', 'create', 'Creer des taches', 'Permet de creer des taches', 'productivity'),
('tasks.edit', 'tasks', 'edit', 'Modifier les taches', 'Permet de modifier les taches', 'productivity'),
('tasks.delete', 'tasks', 'delete', 'Supprimer des taches', 'Permet de supprimer des taches', 'productivity'),

-- ACTIVITIES
('activities.view', 'activities', 'view', 'Voir les activites', 'Permet de consulter les activites', 'productivity'),
('activities.create', 'activities', 'create', 'Creer des activites', 'Permet de creer des activites', 'productivity'),
('activities.edit', 'activities', 'edit', 'Modifier les activites', 'Permet de modifier les activites', 'productivity'),
('activities.delete', 'activities', 'delete', 'Supprimer des activites', 'Permet de supprimer des activites', 'productivity'),

-- PIPELINES
('pipelines.view', 'pipelines', 'view', 'Voir les pipelines', 'Permet de consulter les pipelines', 'crm'),
('pipelines.create', 'pipelines', 'create', 'Creer des pipelines', 'Permet de creer des pipelines', 'crm'),
('pipelines.edit', 'pipelines', 'edit', 'Modifier les pipelines', 'Permet de modifier les pipelines', 'crm'),
('pipelines.delete', 'pipelines', 'delete', 'Supprimer des pipelines', 'Permet de supprimer des pipelines', 'crm'),

-- CAMPAIGNS
('campaigns.view', 'campaigns', 'view', 'Voir les campagnes', 'Permet de consulter les campagnes marketing', 'marketing'),
('campaigns.create', 'campaigns', 'create', 'Creer des campagnes', 'Permet de creer des campagnes', 'marketing'),
('campaigns.edit', 'campaigns', 'edit', 'Modifier les campagnes', 'Permet de modifier les campagnes', 'marketing'),
('campaigns.delete', 'campaigns', 'delete', 'Supprimer des campagnes', 'Permet de supprimer des campagnes', 'marketing'),
('campaigns.send', 'campaigns', 'send', 'Envoyer des campagnes', 'Permet d envoyer des campagnes', 'marketing'),

-- AUTOMATIONS
('automations.view', 'automations', 'view', 'Voir les automations', 'Permet de consulter les automations', 'marketing'),
('automations.create', 'automations', 'create', 'Creer des automations', 'Permet de creer des automations', 'marketing'),
('automations.edit', 'automations', 'edit', 'Modifier les automations', 'Permet de modifier les automations', 'marketing'),
('automations.delete', 'automations', 'delete', 'Supprimer des automations', 'Permet de supprimer des automations', 'marketing'),

-- FORMS
('forms.view', 'forms', 'view', 'Voir les formulaires', 'Permet de consulter les formulaires', 'marketing'),
('forms.create', 'forms', 'create', 'Creer des formulaires', 'Permet de creer des formulaires', 'marketing'),
('forms.edit', 'forms', 'edit', 'Modifier les formulaires', 'Permet de modifier les formulaires', 'marketing'),
('forms.delete', 'forms', 'delete', 'Supprimer des formulaires', 'Permet de supprimer des formulaires', 'marketing'),

-- QUOTES
('quotes.view', 'quotes', 'view', 'Voir les devis', 'Permet de consulter les devis', 'sales'),
('quotes.create', 'quotes', 'create', 'Creer des devis', 'Permet de creer des devis', 'sales'),
('quotes.edit', 'quotes', 'edit', 'Modifier les devis', 'Permet de modifier les devis', 'sales'),
('quotes.delete', 'quotes', 'delete', 'Supprimer des devis', 'Permet de supprimer des devis', 'sales'),
('quotes.send', 'quotes', 'send', 'Envoyer des devis', 'Permet d envoyer des devis aux clients', 'sales'),

-- DOCUMENTS
('documents.view', 'documents', 'view', 'Voir les documents', 'Permet de consulter les documents', 'content'),
('documents.create', 'documents', 'create', 'Creer des documents', 'Permet d uploader des documents', 'content'),
('documents.edit', 'documents', 'edit', 'Modifier les documents', 'Permet de modifier les documents', 'content'),
('documents.delete', 'documents', 'delete', 'Supprimer des documents', 'Permet de supprimer des documents', 'content'),

-- TEMPLATES
('templates.view', 'templates', 'view', 'Voir les templates', 'Permet de consulter les templates email', 'content'),
('templates.create', 'templates', 'create', 'Creer des templates', 'Permet de creer des templates', 'content'),
('templates.edit', 'templates', 'edit', 'Modifier les templates', 'Permet de modifier les templates', 'content'),
('templates.delete', 'templates', 'delete', 'Supprimer des templates', 'Permet de supprimer des templates', 'content'),

-- USERS
('users.view', 'users', 'view', 'Voir les utilisateurs', 'Permet de consulter la liste des utilisateurs', 'admin'),
('users.invite', 'users', 'invite', 'Inviter des utilisateurs', 'Permet d inviter de nouveaux membres', 'admin'),
('users.edit', 'users', 'edit', 'Modifier les utilisateurs', 'Permet de modifier les profils utilisateurs', 'admin'),
('users.delete', 'users', 'delete', 'Supprimer des utilisateurs', 'Permet de supprimer des utilisateurs', 'admin'),

-- TEAMS
('teams.view', 'teams', 'view', 'Voir les equipes', 'Permet de consulter les equipes', 'admin'),
('teams.create', 'teams', 'create', 'Creer des equipes', 'Permet de creer des equipes', 'admin'),
('teams.edit', 'teams', 'edit', 'Modifier les equipes', 'Permet de modifier les equipes', 'admin'),
('teams.delete', 'teams', 'delete', 'Supprimer des equipes', 'Permet de supprimer des equipes', 'admin'),

-- SETTINGS
('settings.view', 'settings', 'view', 'Voir les parametres', 'Permet de consulter les parametres', 'admin'),
('settings.edit', 'settings', 'edit', 'Modifier les parametres', 'Permet de modifier les parametres', 'admin'),

-- BILLING
('billing.view', 'billing', 'view', 'Voir la facturation', 'Permet de consulter les factures et abonnement', 'admin'),
('billing.edit', 'billing', 'edit', 'Modifier la facturation', 'Permet de modifier l abonnement', 'admin'),

-- REPORTS
('reports.view', 'reports', 'view', 'Voir les rapports', 'Permet de consulter les rapports et analytics', 'analytics'),
('reports.export', 'reports', 'export', 'Exporter les rapports', 'Permet d exporter les rapports', 'analytics'),

-- TICKETS
('tickets.view', 'tickets', 'view', 'Voir les tickets', 'Permet de consulter les tickets support', 'support'),
('tickets.create', 'tickets', 'create', 'Creer des tickets', 'Permet de creer des tickets', 'support'),
('tickets.edit', 'tickets', 'edit', 'Modifier les tickets', 'Permet de modifier les tickets', 'support'),
('tickets.delete', 'tickets', 'delete', 'Supprimer des tickets', 'Permet de supprimer des tickets', 'support'),
('tickets.assign', 'tickets', 'assign', 'Assigner des tickets', 'Permet d assigner des tickets', 'support'),

-- BOOKINGS
('bookings.view', 'bookings', 'view', 'Voir les reservations', 'Permet de consulter les reservations', 'support'),
('bookings.create', 'bookings', 'create', 'Creer des reservations', 'Permet de creer des reservations', 'support'),
('bookings.edit', 'bookings', 'edit', 'Modifier les reservations', 'Permet de modifier les reservations', 'support'),
('bookings.delete', 'bookings', 'delete', 'Supprimer des reservations', 'Permet de supprimer des reservations', 'support')

ON CONFLICT (code) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  category = EXCLUDED.category;

-- =============================================
-- 3. ATTRIBUTION PERMISSIONS AUX ROLES
-- =============================================
-- Supprimer les attributions existantes et re-creer
DELETE FROM role_permissions WHERE role_id IN (SELECT id FROM roles WHERE is_system = true);

-- SUPER_ADMIN: Toutes les permissions
INSERT INTO role_permissions (role_id, permission_id, granted)
SELECT r.id, p.id, true
FROM roles r, permissions p
WHERE r.code = 'super_admin' AND r.organization_id IS NULL;

-- ADMIN: Toutes les permissions sauf billing.edit
INSERT INTO role_permissions (role_id, permission_id, granted)
SELECT r.id, p.id, true
FROM roles r, permissions p
WHERE r.code = 'admin' AND r.organization_id IS NULL
AND p.code != 'billing.edit';

-- MANAGER: CRM + Productivity + Reports + Users view/edit + Teams
INSERT INTO role_permissions (role_id, permission_id, granted)
SELECT r.id, p.id, true
FROM roles r, permissions p
WHERE r.code = 'manager' AND r.organization_id IS NULL
AND (
  p.module IN ('leads', 'companies', 'deals', 'contacts', 'tasks', 'activities', 'pipelines', 'quotes', 'documents', 'templates', 'reports', 'teams')
  OR p.code IN ('users.view', 'users.edit', 'settings.view')
);

-- SALES_REP: CRM (view/create/edit) + Tasks + Activities + Quotes
INSERT INTO role_permissions (role_id, permission_id, granted)
SELECT r.id, p.id, true
FROM roles r, permissions p
WHERE r.code = 'sales_rep' AND r.organization_id IS NULL
AND (
  (p.module IN ('leads', 'companies', 'deals', 'contacts', 'tasks', 'activities', 'quotes') AND p.action IN ('view', 'create', 'edit'))
  OR p.code IN ('templates.view', 'documents.view', 'pipelines.view', 'reports.view')
);

-- MARKETING: Campaigns + Forms + Automations + Templates + Reports
INSERT INTO role_permissions (role_id, permission_id, granted)
SELECT r.id, p.id, true
FROM roles r, permissions p
WHERE r.code = 'marketing' AND r.organization_id IS NULL
AND (
  p.module IN ('campaigns', 'forms', 'automations', 'templates')
  OR p.code IN ('leads.view', 'contacts.view', 'reports.view', 'reports.export')
);

-- VIEWER: Uniquement lecture sur tout
INSERT INTO role_permissions (role_id, permission_id, granted)
SELECT r.id, p.id, true
FROM roles r, permissions p
WHERE r.code = 'viewer' AND r.organization_id IS NULL
AND p.action = 'view';

-- =============================================
-- 4. MAJ POLITIQUES RLS - LEADS
-- =============================================
DROP POLICY IF EXISTS "leads_select" ON leads;
CREATE POLICY "leads_select"
  ON leads FOR SELECT
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'leads.view')
  );

DROP POLICY IF EXISTS "leads_insert" ON leads;
CREATE POLICY "leads_insert"
  ON leads FOR INSERT
  WITH CHECK (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'leads.create')
  );

DROP POLICY IF EXISTS "leads_update" ON leads;
CREATE POLICY "leads_update"
  ON leads FOR UPDATE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'leads.edit')
  );

DROP POLICY IF EXISTS "leads_delete" ON leads;
CREATE POLICY "leads_delete"
  ON leads FOR DELETE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'leads.delete')
  );

-- =============================================
-- 5. MAJ POLITIQUES RLS - COMPANIES
-- =============================================
DROP POLICY IF EXISTS "companies_select" ON companies;
CREATE POLICY "companies_select"
  ON companies FOR SELECT
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'companies.view')
  );

DROP POLICY IF EXISTS "companies_insert" ON companies;
CREATE POLICY "companies_insert"
  ON companies FOR INSERT
  WITH CHECK (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'companies.create')
  );

DROP POLICY IF EXISTS "companies_update" ON companies;
CREATE POLICY "companies_update"
  ON companies FOR UPDATE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'companies.edit')
  );

DROP POLICY IF EXISTS "companies_delete" ON companies;
CREATE POLICY "companies_delete"
  ON companies FOR DELETE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'companies.delete')
  );

-- =============================================
-- 6. MAJ POLITIQUES RLS - DEALS
-- =============================================
DROP POLICY IF EXISTS "deals_select" ON deals;
CREATE POLICY "deals_select"
  ON deals FOR SELECT
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'deals.view')
  );

DROP POLICY IF EXISTS "deals_insert" ON deals;
CREATE POLICY "deals_insert"
  ON deals FOR INSERT
  WITH CHECK (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'deals.create')
  );

DROP POLICY IF EXISTS "deals_update" ON deals;
CREATE POLICY "deals_update"
  ON deals FOR UPDATE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'deals.edit')
  );

DROP POLICY IF EXISTS "deals_delete" ON deals;
CREATE POLICY "deals_delete"
  ON deals FOR DELETE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'deals.delete')
  );

-- =============================================
-- 7. MAJ POLITIQUES RLS - CONTACTS
-- =============================================
DROP POLICY IF EXISTS "contacts_select" ON contacts;
CREATE POLICY "contacts_select"
  ON contacts FOR SELECT
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'contacts.view')
  );

DROP POLICY IF EXISTS "contacts_insert" ON contacts;
CREATE POLICY "contacts_insert"
  ON contacts FOR INSERT
  WITH CHECK (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'contacts.create')
  );

DROP POLICY IF EXISTS "contacts_update" ON contacts;
CREATE POLICY "contacts_update"
  ON contacts FOR UPDATE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'contacts.edit')
  );

DROP POLICY IF EXISTS "contacts_delete" ON contacts;
CREATE POLICY "contacts_delete"
  ON contacts FOR DELETE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'contacts.delete')
  );

-- =============================================
-- 8. MAJ POLITIQUES RLS - TASKS
-- =============================================
DROP POLICY IF EXISTS "tasks_select" ON tasks;
CREATE POLICY "tasks_select"
  ON tasks FOR SELECT
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'tasks.view')
  );

DROP POLICY IF EXISTS "tasks_insert" ON tasks;
CREATE POLICY "tasks_insert"
  ON tasks FOR INSERT
  WITH CHECK (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'tasks.create')
  );

DROP POLICY IF EXISTS "tasks_update" ON tasks;
CREATE POLICY "tasks_update"
  ON tasks FOR UPDATE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'tasks.edit')
  );

DROP POLICY IF EXISTS "tasks_delete" ON tasks;
CREATE POLICY "tasks_delete"
  ON tasks FOR DELETE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'tasks.delete')
  );

-- =============================================
-- 9. MAJ POLITIQUES RLS - ACTIVITIES
-- =============================================
DROP POLICY IF EXISTS "activities_select" ON activities;
CREATE POLICY "activities_select"
  ON activities FOR SELECT
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'activities.view')
  );

DROP POLICY IF EXISTS "activities_insert" ON activities;
CREATE POLICY "activities_insert"
  ON activities FOR INSERT
  WITH CHECK (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'activities.create')
  );

DROP POLICY IF EXISTS "activities_update" ON activities;
CREATE POLICY "activities_update"
  ON activities FOR UPDATE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'activities.edit')
  );

DROP POLICY IF EXISTS "activities_delete" ON activities;
CREATE POLICY "activities_delete"
  ON activities FOR DELETE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'activities.delete')
  );

-- =============================================
-- 10. MAJ POLITIQUES RLS - PIPELINE_STAGES
-- =============================================
DROP POLICY IF EXISTS "pipeline_stages_select" ON pipeline_stages;
CREATE POLICY "pipeline_stages_select"
  ON pipeline_stages FOR SELECT
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'pipelines.view')
  );

DROP POLICY IF EXISTS "pipeline_stages_insert" ON pipeline_stages;
CREATE POLICY "pipeline_stages_insert"
  ON pipeline_stages FOR INSERT
  WITH CHECK (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'pipelines.create')
  );

DROP POLICY IF EXISTS "pipeline_stages_update" ON pipeline_stages;
CREATE POLICY "pipeline_stages_update"
  ON pipeline_stages FOR UPDATE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'pipelines.edit')
  );

DROP POLICY IF EXISTS "pipeline_stages_delete" ON pipeline_stages;
CREATE POLICY "pipeline_stages_delete"
  ON pipeline_stages FOR DELETE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'pipelines.delete')
  );

-- =============================================
-- 11. MAJ POLITIQUES RLS - QUOTES
-- =============================================
DROP POLICY IF EXISTS "quotes_select" ON quotes;
CREATE POLICY "quotes_select"
  ON quotes FOR SELECT
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'quotes.view')
  );

DROP POLICY IF EXISTS "quotes_insert" ON quotes;
CREATE POLICY "quotes_insert"
  ON quotes FOR INSERT
  WITH CHECK (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'quotes.create')
  );

DROP POLICY IF EXISTS "quotes_update" ON quotes;
CREATE POLICY "quotes_update"
  ON quotes FOR UPDATE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'quotes.edit')
  );

DROP POLICY IF EXISTS "quotes_delete" ON quotes;
CREATE POLICY "quotes_delete"
  ON quotes FOR DELETE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'quotes.delete')
  );

-- =============================================
-- 12. MAJ POLITIQUES RLS - DOCUMENTS
-- =============================================
DROP POLICY IF EXISTS "documents_select" ON documents;
CREATE POLICY "documents_select"
  ON documents FOR SELECT
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'documents.view')
  );

DROP POLICY IF EXISTS "documents_insert" ON documents;
CREATE POLICY "documents_insert"
  ON documents FOR INSERT
  WITH CHECK (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'documents.create')
  );

DROP POLICY IF EXISTS "documents_update" ON documents;
CREATE POLICY "documents_update"
  ON documents FOR UPDATE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'documents.edit')
  );

DROP POLICY IF EXISTS "documents_delete" ON documents;
CREATE POLICY "documents_delete"
  ON documents FOR DELETE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'documents.delete')
  );

-- =============================================
-- 13. MAJ POLITIQUES RLS - MESSAGE_TEMPLATES
-- =============================================
DROP POLICY IF EXISTS "message_templates_select" ON message_templates;
CREATE POLICY "message_templates_select"
  ON message_templates FOR SELECT
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'templates.view')
  );

DROP POLICY IF EXISTS "message_templates_insert" ON message_templates;
CREATE POLICY "message_templates_insert"
  ON message_templates FOR INSERT
  WITH CHECK (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'templates.create')
  );

DROP POLICY IF EXISTS "message_templates_update" ON message_templates;
CREATE POLICY "message_templates_update"
  ON message_templates FOR UPDATE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'templates.edit')
  );

DROP POLICY IF EXISTS "message_templates_delete" ON message_templates;
CREATE POLICY "message_templates_delete"
  ON message_templates FOR DELETE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'templates.delete')
  );

-- =============================================
-- 14. MAJ POLITIQUES RLS - CAMPAIGNS
-- =============================================
DROP POLICY IF EXISTS "campaigns_select" ON campaigns;
CREATE POLICY "campaigns_select"
  ON campaigns FOR SELECT
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'campaigns.view')
  );

DROP POLICY IF EXISTS "campaigns_insert" ON campaigns;
CREATE POLICY "campaigns_insert"
  ON campaigns FOR INSERT
  WITH CHECK (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'campaigns.create')
  );

DROP POLICY IF EXISTS "campaigns_update" ON campaigns;
CREATE POLICY "campaigns_update"
  ON campaigns FOR UPDATE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'campaigns.edit')
  );

DROP POLICY IF EXISTS "campaigns_delete" ON campaigns;
CREATE POLICY "campaigns_delete"
  ON campaigns FOR DELETE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'campaigns.delete')
  );

-- =============================================
-- 15. MAJ POLITIQUES RLS - FORMS
-- =============================================
DROP POLICY IF EXISTS "forms_select" ON forms;
CREATE POLICY "forms_select"
  ON forms FOR SELECT
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'forms.view')
  );

DROP POLICY IF EXISTS "forms_insert" ON forms;
CREATE POLICY "forms_insert"
  ON forms FOR INSERT
  WITH CHECK (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'forms.create')
  );

DROP POLICY IF EXISTS "forms_update" ON forms;
CREATE POLICY "forms_update"
  ON forms FOR UPDATE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'forms.edit')
  );

DROP POLICY IF EXISTS "forms_delete" ON forms;
CREATE POLICY "forms_delete"
  ON forms FOR DELETE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'forms.delete')
  );

-- =============================================
-- 16. MAJ POLITIQUES RLS - AUTOMATIONS
-- =============================================
DROP POLICY IF EXISTS "automations_select" ON automations;
CREATE POLICY "automations_select"
  ON automations FOR SELECT
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'automations.view')
  );

DROP POLICY IF EXISTS "automations_insert" ON automations;
CREATE POLICY "automations_insert"
  ON automations FOR INSERT
  WITH CHECK (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'automations.create')
  );

DROP POLICY IF EXISTS "automations_update" ON automations;
CREATE POLICY "automations_update"
  ON automations FOR UPDATE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'automations.edit')
  );

DROP POLICY IF EXISTS "automations_delete" ON automations;
CREATE POLICY "automations_delete"
  ON automations FOR DELETE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'automations.delete')
  );

-- =============================================
-- 17. MAJ POLITIQUES RLS - TICKETS
-- =============================================
DROP POLICY IF EXISTS "tickets_select" ON tickets;
CREATE POLICY "tickets_select"
  ON tickets FOR SELECT
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'tickets.view')
  );

DROP POLICY IF EXISTS "tickets_insert" ON tickets;
CREATE POLICY "tickets_insert"
  ON tickets FOR INSERT
  WITH CHECK (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'tickets.create')
  );

DROP POLICY IF EXISTS "tickets_update" ON tickets;
CREATE POLICY "tickets_update"
  ON tickets FOR UPDATE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'tickets.edit')
  );

DROP POLICY IF EXISTS "tickets_delete" ON tickets;
CREATE POLICY "tickets_delete"
  ON tickets FOR DELETE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'tickets.delete')
  );

-- =============================================
-- 18. MAJ POLITIQUES RLS - PROFILES (ADMIN ONLY FOR EDIT)
-- =============================================
DROP POLICY IF EXISTS "profiles_update_admin" ON profiles;
CREATE POLICY "profiles_update_admin"
  ON profiles FOR UPDATE
  USING (
    -- User peut toujours modifier son propre profil
    id = auth.uid()
    OR (
      -- Ou admin peut modifier les autres profils de son org
      organization_id = get_user_org_id(auth.uid())
      AND check_permission(auth.uid(), 'users.edit')
    )
  );

-- =============================================
-- 19. MAJ POLITIQUES RLS - TEAMS
-- =============================================
DROP POLICY IF EXISTS "teams_select" ON teams;
CREATE POLICY "teams_select"
  ON teams FOR SELECT
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'teams.view')
  );

DROP POLICY IF EXISTS "teams_insert" ON teams;
CREATE POLICY "teams_insert"
  ON teams FOR INSERT
  WITH CHECK (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'teams.create')
  );

DROP POLICY IF EXISTS "teams_update" ON teams;
CREATE POLICY "teams_update"
  ON teams FOR UPDATE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'teams.edit')
  );

DROP POLICY IF EXISTS "teams_delete" ON teams;
CREATE POLICY "teams_delete"
  ON teams FOR DELETE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'teams.delete')
  );

-- =============================================
-- 20. REVOKE PUBLIC + GRANT SERVICE_ROLE
-- =============================================
-- Les nouvelles fonctions doivent etre restreintes

REVOKE EXECUTE ON FUNCTION check_permission(UUID, VARCHAR) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION check_permission(UUID, VARCHAR) TO authenticated;

REVOKE EXECUTE ON FUNCTION is_org_owner(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION is_org_owner(UUID) TO authenticated;

REVOKE EXECUTE ON FUNCTION get_user_org_id(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION get_user_org_id(UUID) TO authenticated;

-- =============================================
-- 21. COMMENTS
-- =============================================
COMMENT ON FUNCTION check_permission IS 'Verifie si un utilisateur a une permission via son role RBAC';
COMMENT ON FUNCTION is_org_owner IS 'Verifie si un utilisateur est owner de son organization';
COMMENT ON FUNCTION get_user_org_id IS 'Retourne l organization_id d un utilisateur';
