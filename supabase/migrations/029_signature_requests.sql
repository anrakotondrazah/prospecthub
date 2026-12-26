-- Migration 029: Signature Electronique
-- Tables pour gerer les demandes de signature, templates et usage

-- =====================================================
-- TABLE: signature_templates
-- Templates de signature reutilisables par organisation
-- =====================================================
CREATE TABLE IF NOT EXISTS signature_templates (
  id SERIAL PRIMARY KEY,
  organization_id INT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  content JSONB NOT NULL DEFAULT '{}',
  is_default BOOLEAN DEFAULT false,
  created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_signature_templates_org ON signature_templates(organization_id);
CREATE INDEX IF NOT EXISTS idx_signature_templates_created_by ON signature_templates(created_by);

-- =====================================================
-- TABLE: signature_requests
-- Demandes de signature envoyees aux contacts
-- =====================================================
CREATE TABLE IF NOT EXISTS signature_requests (
  id SERIAL PRIMARY KEY,
  organization_id INT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  template_id INT REFERENCES signature_templates(id) ON DELETE SET NULL,
  quote_id INT REFERENCES quotes(id) ON DELETE SET NULL,
  lead_id INT REFERENCES leads(id) ON DELETE SET NULL,
  company_id INT REFERENCES companies(id) ON DELETE SET NULL,

  -- Destinataire
  recipient_name VARCHAR(255) NOT NULL,
  recipient_email VARCHAR(255) NOT NULL,

  -- Statut
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'viewed', 'signed', 'declined', 'expired')),

  -- Dates
  sent_at TIMESTAMPTZ,
  viewed_at TIMESTAMPTZ,
  signed_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ,

  -- Document
  document_url TEXT,
  signed_document_url TEXT,

  -- Metadata
  ip_address VARCHAR(45),
  user_agent TEXT,
  signature_data JSONB,

  created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_signature_requests_org ON signature_requests(organization_id);
CREATE INDEX IF NOT EXISTS idx_signature_requests_quote ON signature_requests(quote_id);
CREATE INDEX IF NOT EXISTS idx_signature_requests_lead ON signature_requests(lead_id);
CREATE INDEX IF NOT EXISTS idx_signature_requests_status ON signature_requests(status);
CREATE INDEX IF NOT EXISTS idx_signature_requests_created_by ON signature_requests(created_by);

-- =====================================================
-- TABLE: signature_usage
-- Tracking mensuel de l'usage des signatures par org
-- =====================================================
CREATE TABLE IF NOT EXISTS signature_usage (
  id SERIAL PRIMARY KEY,
  organization_id INT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  year INT NOT NULL,
  month INT NOT NULL CHECK (month >= 1 AND month <= 12),
  signatures_sent INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),

  UNIQUE(organization_id, year, month)
);

CREATE INDEX IF NOT EXISTS idx_signature_usage_org ON signature_usage(organization_id);
CREATE INDEX IF NOT EXISTS idx_signature_usage_period ON signature_usage(year, month);

-- =====================================================
-- RLS: Enable Row Level Security
-- =====================================================
ALTER TABLE signature_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE signature_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE signature_usage ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- FONCTIONS: Quota et usage
-- =====================================================

-- Fonction pour verifier le quota de signatures
CREATE OR REPLACE FUNCTION check_signature_quota(org_id INT)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY INVOKER
AS $$
DECLARE
  plan_limit INT;
  current_usage INT;
  current_year INT;
  current_month INT;
BEGIN
  current_year := EXTRACT(YEAR FROM NOW());
  current_month := EXTRACT(MONTH FROM NOW());

  -- Get plan limit from subscription
  SELECT (sp.limits->>'signatures_per_month')::INT INTO plan_limit
  FROM subscriptions s
  JOIN subscription_plans sp ON s.plan_id = sp.id
  WHERE s.organization_id = org_id
    AND s.status = 'active'
  LIMIT 1;

  -- No active subscription or no limit defined
  IF plan_limit IS NULL THEN
    RETURN FALSE;
  END IF;

  -- Unlimited (-1)
  IF plan_limit = -1 THEN
    RETURN TRUE;
  END IF;

  -- Zero means feature not available
  IF plan_limit = 0 THEN
    RETURN FALSE;
  END IF;

  -- Get current usage
  SELECT signatures_sent INTO current_usage
  FROM signature_usage
  WHERE organization_id = org_id
    AND year = current_year
    AND month = current_month;

  current_usage := COALESCE(current_usage, 0);

  RETURN current_usage < plan_limit;
END;
$$;

-- Fonction pour incrementer l'usage
CREATE OR REPLACE FUNCTION increment_signature_usage(org_id INT)
RETURNS VOID
LANGUAGE plpgsql
SECURITY INVOKER
AS $$
DECLARE
  current_year INT;
  current_month INT;
BEGIN
  current_year := EXTRACT(YEAR FROM NOW());
  current_month := EXTRACT(MONTH FROM NOW());

  INSERT INTO signature_usage (organization_id, year, month, signatures_sent)
  VALUES (org_id, current_year, current_month, 1)
  ON CONFLICT (organization_id, year, month)
  DO UPDATE SET
    signatures_sent = signature_usage.signatures_sent + 1,
    updated_at = NOW();
END;
$$;

-- =====================================================
-- TRIGGER: Updated_at automatique
-- =====================================================
CREATE OR REPLACE FUNCTION update_signature_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_signature_templates_updated_at ON signature_templates;
CREATE TRIGGER trigger_signature_templates_updated_at
  BEFORE UPDATE ON signature_templates
  FOR EACH ROW EXECUTE FUNCTION update_signature_updated_at();

DROP TRIGGER IF EXISTS trigger_signature_requests_updated_at ON signature_requests;
CREATE TRIGGER trigger_signature_requests_updated_at
  BEFORE UPDATE ON signature_requests
  FOR EACH ROW EXECUTE FUNCTION update_signature_updated_at();

-- =====================================================
-- COMMENT: Documentation
-- =====================================================
COMMENT ON TABLE signature_templates IS 'Templates de signature electronique par organisation';
COMMENT ON TABLE signature_requests IS 'Demandes de signature envoyees aux destinataires';
COMMENT ON TABLE signature_usage IS 'Suivi mensuel de l''usage des signatures par organisation';
