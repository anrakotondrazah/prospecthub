-- Migration 020: Automations module
-- Workflow automation with triggers, conditions, and actions
-- IDEMPOTENT: Safe to run multiple times

-- Enable uuid-ossp if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- TABLE: automations
-- Main automation rules (triggered workflows)
-- =============================================
CREATE TABLE IF NOT EXISTS automations (
  id SERIAL PRIMARY KEY,
  uuid UUID DEFAULT uuid_generate_v4() UNIQUE NOT NULL,
  organization_id INT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'paused', 'archived')),
  trigger_type VARCHAR(50) NOT NULL, -- lead_created, deal_stage_changed, field_updated, scheduled, webhook
  trigger_config JSONB DEFAULT '{}', -- trigger-specific settings (schedule cron, field names, etc.)
  settings JSONB DEFAULT '{}', -- general automation settings (timezone, retry policy, etc.)
  stats JSONB DEFAULT '{"triggered": 0, "completed": 0, "failed": 0}',
  last_triggered_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- TABLE: automation_conditions
-- Conditions that must be met for automation to execute
-- Grouped by condition_group for AND/OR logic
-- =============================================
CREATE TABLE IF NOT EXISTS automation_conditions (
  id SERIAL PRIMARY KEY,
  automation_id INT NOT NULL REFERENCES automations(id) ON DELETE CASCADE,
  condition_group INT DEFAULT 0, -- conditions in same group are ANDed, groups are ORed
  field_path VARCHAR(255) NOT NULL, -- e.g. "lead.status", "deal.amount", "contact.email"
  operator VARCHAR(30) NOT NULL, -- equals, not_equals, contains, gt, lt, gte, lte, is_empty, is_not_empty, in, not_in
  value JSONB, -- comparison value (can be string, number, array, etc.)
  logic_operator VARCHAR(5) DEFAULT 'AND' CHECK (logic_operator IN ('AND', 'OR')),
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- TABLE: automation_actions
-- Actions to execute when automation triggers
-- Executed in display_order with optional delays
-- =============================================
CREATE TABLE IF NOT EXISTS automation_actions (
  id SERIAL PRIMARY KEY,
  automation_id INT NOT NULL REFERENCES automations(id) ON DELETE CASCADE,
  action_type VARCHAR(50) NOT NULL, -- send_email, update_field, create_task, send_webhook, add_tag, move_stage, assign_user, enroll_sequence
  action_config JSONB NOT NULL DEFAULT '{}', -- action-specific config (template_id, field_name, webhook_url, etc.)
  delay_minutes INT DEFAULT 0, -- wait time before executing this action
  display_order INT NOT NULL DEFAULT 0,
  is_enabled BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- TABLE: automation_logs
-- Execution history for auditing and debugging
-- Uses BIGSERIAL for high-volume logging
-- =============================================
CREATE TABLE IF NOT EXISTS automation_logs (
  id BIGSERIAL PRIMARY KEY,
  automation_id INT NOT NULL REFERENCES automations(id) ON DELETE CASCADE,
  action_id INT REFERENCES automation_actions(id) ON DELETE SET NULL,
  triggered_by VARCHAR(50) NOT NULL, -- system, user, webhook, schedule
  entity_type VARCHAR(50), -- lead, deal, contact, company
  entity_id INT, -- ID of the entity that triggered the automation
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'running', 'completed', 'failed', 'skipped')),
  started_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  error_message TEXT,
  input_data JSONB DEFAULT '{}', -- snapshot of entity data at trigger time
  output_data JSONB DEFAULT '{}', -- result of action execution
  metadata JSONB DEFAULT '{}' -- additional context (user_agent, ip, etc.)
);

-- =============================================
-- INDEXES for performance
-- =============================================
-- automations: filter by org, status, trigger type
CREATE INDEX IF NOT EXISTS idx_automations_org ON automations(organization_id);
CREATE INDEX IF NOT EXISTS idx_automations_status ON automations(status);
CREATE INDEX IF NOT EXISTS idx_automations_trigger_type ON automations(trigger_type);
CREATE INDEX IF NOT EXISTS idx_automations_org_status ON automations(organization_id, status);
CREATE INDEX IF NOT EXISTS idx_automations_last_triggered ON automations(last_triggered_at) WHERE status = 'active';

-- automation_conditions: lookup by automation
CREATE INDEX IF NOT EXISTS idx_automation_conditions_automation ON automation_conditions(automation_id);
CREATE INDEX IF NOT EXISTS idx_automation_conditions_order ON automation_conditions(automation_id, condition_group, display_order);

-- automation_actions: lookup by automation, ordered execution
CREATE INDEX IF NOT EXISTS idx_automation_actions_automation ON automation_actions(automation_id);
CREATE INDEX IF NOT EXISTS idx_automation_actions_order ON automation_actions(automation_id, display_order);
CREATE INDEX IF NOT EXISTS idx_automation_actions_enabled ON automation_actions(automation_id, is_enabled) WHERE is_enabled = true;

-- automation_logs: query by automation, status, time range
CREATE INDEX IF NOT EXISTS idx_automation_logs_automation ON automation_logs(automation_id);
CREATE INDEX IF NOT EXISTS idx_automation_logs_status ON automation_logs(status);
CREATE INDEX IF NOT EXISTS idx_automation_logs_started ON automation_logs(started_at DESC);
CREATE INDEX IF NOT EXISTS idx_automation_logs_entity ON automation_logs(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_automation_logs_automation_status ON automation_logs(automation_id, status);

-- =============================================
-- Enable Row Level Security
-- =============================================
ALTER TABLE automations ENABLE ROW LEVEL SECURITY;
ALTER TABLE automation_conditions ENABLE ROW LEVEL SECURITY;
ALTER TABLE automation_actions ENABLE ROW LEVEL SECURITY;
ALTER TABLE automation_logs ENABLE ROW LEVEL SECURITY;

-- =============================================
-- RLS Policies for automations
-- =============================================
DROP POLICY IF EXISTS "automations_select" ON automations;
CREATE POLICY "automations_select" ON automations FOR SELECT
  USING (organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid()));

DROP POLICY IF EXISTS "automations_insert" ON automations;
CREATE POLICY "automations_insert" ON automations FOR INSERT
  WITH CHECK (organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid()));

DROP POLICY IF EXISTS "automations_update" ON automations;
CREATE POLICY "automations_update" ON automations FOR UPDATE
  USING (organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid()));

DROP POLICY IF EXISTS "automations_delete" ON automations;
CREATE POLICY "automations_delete" ON automations FOR DELETE
  USING (organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid()));

-- =============================================
-- RLS Policies for automation_conditions
-- =============================================
DROP POLICY IF EXISTS "automation_conditions_select" ON automation_conditions;
CREATE POLICY "automation_conditions_select" ON automation_conditions FOR SELECT
  USING (automation_id IN (SELECT id FROM automations WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())));

DROP POLICY IF EXISTS "automation_conditions_insert" ON automation_conditions;
CREATE POLICY "automation_conditions_insert" ON automation_conditions FOR INSERT
  WITH CHECK (automation_id IN (SELECT id FROM automations WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())));

DROP POLICY IF EXISTS "automation_conditions_update" ON automation_conditions;
CREATE POLICY "automation_conditions_update" ON automation_conditions FOR UPDATE
  USING (automation_id IN (SELECT id FROM automations WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())));

DROP POLICY IF EXISTS "automation_conditions_delete" ON automation_conditions;
CREATE POLICY "automation_conditions_delete" ON automation_conditions FOR DELETE
  USING (automation_id IN (SELECT id FROM automations WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())));

-- =============================================
-- RLS Policies for automation_actions
-- =============================================
DROP POLICY IF EXISTS "automation_actions_select" ON automation_actions;
CREATE POLICY "automation_actions_select" ON automation_actions FOR SELECT
  USING (automation_id IN (SELECT id FROM automations WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())));

DROP POLICY IF EXISTS "automation_actions_insert" ON automation_actions;
CREATE POLICY "automation_actions_insert" ON automation_actions FOR INSERT
  WITH CHECK (automation_id IN (SELECT id FROM automations WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())));

DROP POLICY IF EXISTS "automation_actions_update" ON automation_actions;
CREATE POLICY "automation_actions_update" ON automation_actions FOR UPDATE
  USING (automation_id IN (SELECT id FROM automations WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())));

DROP POLICY IF EXISTS "automation_actions_delete" ON automation_actions;
CREATE POLICY "automation_actions_delete" ON automation_actions FOR DELETE
  USING (automation_id IN (SELECT id FROM automations WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())));

-- =============================================
-- RLS Policies for automation_logs
-- =============================================
DROP POLICY IF EXISTS "automation_logs_select" ON automation_logs;
CREATE POLICY "automation_logs_select" ON automation_logs FOR SELECT
  USING (automation_id IN (SELECT id FROM automations WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())));

DROP POLICY IF EXISTS "automation_logs_insert" ON automation_logs;
CREATE POLICY "automation_logs_insert" ON automation_logs FOR INSERT
  WITH CHECK (automation_id IN (SELECT id FROM automations WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())));

-- Note: UPDATE and DELETE on logs typically restricted to admins or system only
-- Adding policies for completeness but consider restricting in production
DROP POLICY IF EXISTS "automation_logs_update" ON automation_logs;
CREATE POLICY "automation_logs_update" ON automation_logs FOR UPDATE
  USING (automation_id IN (SELECT id FROM automations WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())));

DROP POLICY IF EXISTS "automation_logs_delete" ON automation_logs;
CREATE POLICY "automation_logs_delete" ON automation_logs FOR DELETE
  USING (automation_id IN (SELECT id FROM automations WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())));

-- =============================================
-- TRIGGERS
-- =============================================

-- Trigger to update updated_at on automations
CREATE OR REPLACE FUNCTION update_automations_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_automations_updated_at ON automations;
CREATE TRIGGER trigger_automations_updated_at
  BEFORE UPDATE ON automations
  FOR EACH ROW
  EXECUTE FUNCTION update_automations_updated_at();

-- Trigger to update updated_at on automation_actions
CREATE OR REPLACE FUNCTION update_automation_actions_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_automation_actions_updated_at ON automation_actions;
CREATE TRIGGER trigger_automation_actions_updated_at
  BEFORE UPDATE ON automation_actions
  FOR EACH ROW
  EXECUTE FUNCTION update_automation_actions_updated_at();

-- =============================================
-- Function to update automation stats
-- Recalculates stats based on automation_logs
-- Handles INSERT, UPDATE, DELETE operations
-- =============================================
CREATE OR REPLACE FUNCTION update_automation_stats()
RETURNS TRIGGER AS $$
DECLARE
  auto_id INT;
  triggered_count BIGINT;
  completed_count BIGINT;
  failed_count BIGINT;
BEGIN
  -- Get automation_id (handle both NEW and OLD for DELETE)
  IF TG_OP = 'DELETE' THEN
    auto_id := OLD.automation_id;
  ELSE
    auto_id := NEW.automation_id;
  END IF;

  -- Skip if automation_id is NULL
  IF auto_id IS NULL THEN
    IF TG_OP = 'DELETE' THEN
      RETURN OLD;
    ELSE
      RETURN NEW;
    END IF;
  END IF;

  -- Calculate stats from logs
  SELECT
    COUNT(*),
    COUNT(*) FILTER (WHERE status = 'completed'),
    COUNT(*) FILTER (WHERE status = 'failed')
  INTO triggered_count, completed_count, failed_count
  FROM automation_logs
  WHERE automation_id = auto_id;

  -- Update automation stats and last_triggered_at
  UPDATE automations
  SET
    stats = jsonb_build_object(
      'triggered', triggered_count,
      'completed', completed_count,
      'failed', failed_count
    ),
    last_triggered_at = (
      SELECT MAX(started_at)
      FROM automation_logs
      WHERE automation_id = auto_id
    )
  WHERE id = auto_id;

  -- Return appropriate record based on operation
  IF TG_OP = 'DELETE' THEN
    RETURN OLD;
  ELSE
    RETURN NEW;
  END IF;
END;
$$ LANGUAGE plpgsql;

-- Trigger for INSERT and UPDATE on automation_logs
DROP TRIGGER IF EXISTS trigger_update_automation_stats ON automation_logs;
CREATE TRIGGER trigger_update_automation_stats
  AFTER INSERT OR UPDATE ON automation_logs
  FOR EACH ROW
  EXECUTE FUNCTION update_automation_stats();

-- Trigger for DELETE on automation_logs
DROP TRIGGER IF EXISTS trigger_update_automation_stats_delete ON automation_logs;
CREATE TRIGGER trigger_update_automation_stats_delete
  AFTER DELETE ON automation_logs
  FOR EACH ROW
  EXECUTE FUNCTION update_automation_stats();

-- =============================================
-- COMMENTS for documentation
-- =============================================
COMMENT ON TABLE automations IS 'Workflow automation rules with triggers and conditions';
COMMENT ON TABLE automation_conditions IS 'Conditions that must be satisfied for automation to execute';
COMMENT ON TABLE automation_actions IS 'Actions to perform when automation triggers';
COMMENT ON TABLE automation_logs IS 'Execution history for auditing and debugging';

COMMENT ON COLUMN automations.trigger_type IS 'Type of event that triggers automation: lead_created, deal_stage_changed, field_updated, scheduled, webhook';
COMMENT ON COLUMN automations.trigger_config IS 'Trigger-specific configuration (cron schedule, field names, webhook secret)';
COMMENT ON COLUMN automations.settings IS 'General automation settings (timezone, retry policy, notification preferences)';
COMMENT ON COLUMN automations.stats IS 'Aggregated execution statistics, auto-updated by trigger';

COMMENT ON COLUMN automation_conditions.condition_group IS 'Conditions in same group are ANDed together, groups are ORed';
COMMENT ON COLUMN automation_conditions.field_path IS 'Dot-notation path to field: lead.status, deal.amount, contact.email';
COMMENT ON COLUMN automation_conditions.operator IS 'Comparison operator: equals, not_equals, contains, gt, lt, gte, lte, is_empty, is_not_empty, in, not_in';

COMMENT ON COLUMN automation_actions.action_type IS 'Type of action: send_email, update_field, create_task, send_webhook, add_tag, move_stage, assign_user, enroll_sequence';
COMMENT ON COLUMN automation_actions.delay_minutes IS 'Wait time before executing this action (0 = immediate)';

COMMENT ON COLUMN automation_logs.triggered_by IS 'What initiated the execution: system, user, webhook, schedule';
COMMENT ON COLUMN automation_logs.input_data IS 'Snapshot of entity data at trigger time for debugging';
COMMENT ON COLUMN automation_logs.output_data IS 'Result or response from action execution';
