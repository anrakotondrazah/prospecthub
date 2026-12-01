-- Migration 021: Billing & Subscriptions
-- Tables pour la gestion des abonnements, factures et paiements

-- =====================================================
-- TABLE: plans (plans d'abonnement disponibles)
-- =====================================================
CREATE TABLE IF NOT EXISTS plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE, -- 'free', 'starter', 'professional', 'enterprise'
  name TEXT NOT NULL,
  price_monthly DECIMAL(10,2) NOT NULL DEFAULT 0,
  price_yearly DECIMAL(10,2) NOT NULL DEFAULT 0,
  stripe_price_id_monthly TEXT,
  stripe_price_id_yearly TEXT,
  limits JSONB NOT NULL DEFAULT '{
    "users": 5,
    "contacts": 1000,
    "emails_per_month": 500,
    "storage_gb": 1,
    "sequences": 3,
    "automations": 5,
    "forms": 10
  }'::jsonb,
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Insert default plans
INSERT INTO plans (code, name, price_monthly, price_yearly, limits, features, display_order) VALUES
('free', 'Free', 0, 0,
  '{"users": 1, "contacts": 100, "emails_per_month": 50, "storage_gb": 0.5, "sequences": 1, "automations": 2, "forms": 3}'::jsonb,
  '["CRM de base", "1 utilisateur", "100 contacts", "Support email"]'::jsonb, 0),
('starter', 'Starter', 29, 290,
  '{"users": 5, "contacts": 5000, "emails_per_month": 1000, "storage_gb": 2, "sequences": 5, "automations": 10, "forms": 20}'::jsonb,
  '["5 utilisateurs", "5,000 contacts", "1,000 emails/mois", "2 Go stockage", "Sequences email", "Automations"]'::jsonb, 1),
('professional', 'Professional', 79, 790,
  '{"users": 15, "contacts": 25000, "emails_per_month": 10000, "storage_gb": 10, "sequences": 20, "automations": 50, "forms": 100}'::jsonb,
  '["15 utilisateurs", "25,000 contacts", "10,000 emails/mois", "10 Go stockage", "API access", "Support prioritaire"]'::jsonb, 2),
('enterprise', 'Enterprise', 199, 1990,
  '{"users": -1, "contacts": 100000, "emails_per_month": 50000, "storage_gb": 50, "sequences": -1, "automations": -1, "forms": -1}'::jsonb,
  '["Utilisateurs illimites", "100,000 contacts", "50,000 emails/mois", "50 Go stockage", "SSO/SAML", "Account manager"]'::jsonb, 3)
ON CONFLICT (code) DO NOTHING;

-- =====================================================
-- TABLE: subscriptions (abonnements des organisations)
-- =====================================================
CREATE TABLE IF NOT EXISTS subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id INT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  plan_id UUID NOT NULL REFERENCES plans(id),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'past_due', 'canceled', 'trialing', 'paused')),
  billing_cycle TEXT NOT NULL DEFAULT 'monthly' CHECK (billing_cycle IN ('monthly', 'yearly')),
  current_period_start TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  current_period_end TIMESTAMPTZ NOT NULL DEFAULT NOW() + INTERVAL '1 month',
  cancel_at_period_end BOOLEAN NOT NULL DEFAULT false,
  canceled_at TIMESTAMPTZ,
  trial_end TIMESTAMPTZ,
  stripe_subscription_id TEXT UNIQUE,
  stripe_customer_id TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(organization_id)
);

-- =====================================================
-- TABLE: invoices (factures)
-- =====================================================
CREATE TABLE IF NOT EXISTS invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id INT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  subscription_id UUID REFERENCES subscriptions(id) ON DELETE SET NULL,
  invoice_number TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'pending', 'paid', 'failed', 'void', 'refunded')),
  amount_subtotal DECIMAL(10,2) NOT NULL DEFAULT 0,
  amount_tax DECIMAL(10,2) NOT NULL DEFAULT 0,
  amount_total DECIMAL(10,2) NOT NULL DEFAULT 0,
  currency TEXT NOT NULL DEFAULT 'EUR',
  due_date TIMESTAMPTZ,
  paid_at TIMESTAMPTZ,
  stripe_invoice_id TEXT UNIQUE,
  stripe_payment_intent_id TEXT,
  pdf_url TEXT,
  line_items JSONB NOT NULL DEFAULT '[]'::jsonb,
  billing_address JSONB,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Generate invoice number atomically using advisory lock
CREATE OR REPLACE FUNCTION generate_invoice_number()
RETURNS TRIGGER AS $$
DECLARE
  next_num INTEGER;
  year_prefix TEXT;
BEGIN
  IF NEW.invoice_number IS NULL THEN
    year_prefix := 'INV-' || TO_CHAR(NOW(), 'YYYY') || '-';
    -- Use advisory lock to prevent race condition
    PERFORM pg_advisory_xact_lock(hashtext('invoice_number_gen'));

    SELECT COALESCE(MAX(SUBSTRING(invoice_number FROM 10)::INTEGER), 0) + 1
    INTO next_num
    FROM invoices
    WHERE invoice_number LIKE year_prefix || '%';

    -- Use LPAD with 5 digits to support > 9999 invoices/year
    NEW.invoice_number := year_prefix || LPAD(next_num::TEXT, 5, '0');
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_generate_invoice_number
  BEFORE INSERT ON invoices
  FOR EACH ROW
  EXECUTE FUNCTION generate_invoice_number();

-- =====================================================
-- TABLE: payment_methods (moyens de paiement)
-- =====================================================
CREATE TABLE IF NOT EXISTS payment_methods (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id INT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  type TEXT NOT NULL DEFAULT 'card' CHECK (type IN ('card', 'sepa_debit', 'bank_transfer')),
  is_default BOOLEAN NOT NULL DEFAULT false,
  brand TEXT, -- visa, mastercard, amex
  last4 TEXT,
  exp_month INTEGER,
  exp_year INTEGER,
  stripe_payment_method_id TEXT UNIQUE,
  billing_details JSONB,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Only one default payment method per org (partial unique index)
CREATE UNIQUE INDEX IF NOT EXISTS unique_default_payment_method
  ON payment_methods(organization_id) WHERE is_default = true;

-- =====================================================
-- TABLE: billing_addresses (adresses de facturation)
-- =====================================================
CREATE TABLE IF NOT EXISTS billing_addresses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id INT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  company_name TEXT,
  address_line1 TEXT NOT NULL,
  address_line2 TEXT,
  city TEXT NOT NULL,
  postal_code TEXT NOT NULL,
  state TEXT,
  country TEXT NOT NULL DEFAULT 'FR',
  vat_number TEXT,
  is_default BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Only one default address per org (partial unique index)
CREATE UNIQUE INDEX IF NOT EXISTS unique_default_billing_address
  ON billing_addresses(organization_id) WHERE is_default = true;

-- =====================================================
-- TABLE: add_ons (extensions achetees)
-- =====================================================
CREATE TABLE IF NOT EXISTS subscription_add_ons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subscription_id UUID NOT NULL REFERENCES subscriptions(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('users', 'contacts', 'emails', 'storage', 'ai_credits')),
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_price DECIMAL(10,2) NOT NULL,
  stripe_subscription_item_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(subscription_id, type)
);

-- =====================================================
-- TABLE: usage_records (tracking d'utilisation)
-- =====================================================
CREATE TABLE IF NOT EXISTS usage_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id INT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  metric TEXT NOT NULL CHECK (metric IN ('users', 'contacts', 'emails_sent', 'storage_bytes', 'ai_credits_used', 'api_calls')),
  value BIGINT NOT NULL DEFAULT 0,
  period_start TIMESTAMPTZ NOT NULL,
  period_end TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for fast lookups
CREATE INDEX IF NOT EXISTS idx_usage_records_org_metric ON usage_records(organization_id, metric, period_start);

-- =====================================================
-- RLS POLICIES
-- =====================================================

ALTER TABLE plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_methods ENABLE ROW LEVEL SECURITY;
ALTER TABLE billing_addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscription_add_ons ENABLE ROW LEVEL SECURITY;
ALTER TABLE usage_records ENABLE ROW LEVEL SECURITY;

-- Plans: readable by all authenticated users
CREATE POLICY "Plans are viewable by authenticated users" ON plans
  FOR SELECT USING (auth.role() = 'authenticated');

-- Subscriptions: org members only
CREATE POLICY "Subscriptions viewable by org members" ON subscriptions
  FOR SELECT USING (
    organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
  );

CREATE POLICY "Subscriptions manageable by org admins" ON subscriptions
  FOR ALL USING (
    organization_id IN (
      SELECT p.organization_id FROM profiles p
      JOIN roles r ON p.role_id = r.id
      WHERE p.id = auth.uid() AND r.code IN ('admin', 'superadmin')
    )
  );

-- Invoices: org members can view, only system/webhooks can create
CREATE POLICY "Invoices viewable by org members" ON invoices
  FOR SELECT USING (
    organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
  );

-- Invoices are created by Stripe webhooks (service role), not users
CREATE POLICY "Invoices created by service role only" ON invoices
  FOR INSERT WITH CHECK (auth.role() = 'service_role');

-- Payment methods: org admins only
CREATE POLICY "Payment methods manageable by org admins" ON payment_methods
  FOR ALL USING (
    organization_id IN (
      SELECT p.organization_id FROM profiles p
      JOIN roles r ON p.role_id = r.id
      WHERE p.id = auth.uid() AND r.code IN ('admin', 'superadmin')
    )
  );

-- Billing addresses: org admins only
CREATE POLICY "Billing addresses manageable by org admins" ON billing_addresses
  FOR ALL USING (
    organization_id IN (
      SELECT p.organization_id FROM profiles p
      JOIN roles r ON p.role_id = r.id
      WHERE p.id = auth.uid() AND r.code IN ('admin', 'superadmin')
    )
  );

-- Add-ons: org members can view, admins can manage
CREATE POLICY "Add-ons viewable by org members" ON subscription_add_ons
  FOR SELECT USING (
    subscription_id IN (
      SELECT s.id FROM subscriptions s
      WHERE s.organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

CREATE POLICY "Add-ons manageable by org admins" ON subscription_add_ons
  FOR ALL USING (
    subscription_id IN (
      SELECT s.id FROM subscriptions s
      JOIN profiles p ON s.organization_id = p.organization_id
      JOIN roles r ON p.role_id = r.id
      WHERE p.id = auth.uid() AND r.code IN ('admin', 'superadmin')
    )
  );

-- Usage records: org members can view, only system can create
CREATE POLICY "Usage records viewable by org members" ON usage_records
  FOR SELECT USING (
    organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
  );

CREATE POLICY "Usage records created by service role only" ON usage_records
  FOR INSERT WITH CHECK (auth.role() = 'service_role');

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Get current subscription with plan details (with auth check)
CREATE OR REPLACE FUNCTION get_current_subscription(org_id INT)
RETURNS JSONB AS $$
DECLARE
  result JSONB;
  user_org_id UUID;
BEGIN
  -- Auth check: verify caller belongs to the requested org
  SELECT organization_id INTO user_org_id
  FROM profiles WHERE id = auth.uid();

  IF user_org_id IS NULL OR user_org_id != org_id THEN
    RAISE EXCEPTION 'Access denied to organization %', org_id;
  END IF;

  SELECT jsonb_build_object(
    'subscription', row_to_json(s.*),
    'plan', row_to_json(p.*),
    'add_ons', COALESCE((
      SELECT jsonb_agg(row_to_json(a.*))
      FROM subscription_add_ons a
      WHERE a.subscription_id = s.id
    ), '[]'::jsonb)
  ) INTO result
  FROM subscriptions s
  JOIN plans p ON s.plan_id = p.id
  WHERE s.organization_id = org_id
  LIMIT 1;

  RETURN COALESCE(result, '{}'::jsonb);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Get usage for current period (with auth check)
CREATE OR REPLACE FUNCTION get_current_usage(org_id INT)
RETURNS JSONB AS $$
DECLARE
  period_start_ts TIMESTAMPTZ;
  result JSONB;
  user_org_id UUID;
BEGIN
  -- Auth check: verify caller belongs to the requested org
  SELECT organization_id INTO user_org_id
  FROM profiles WHERE id = auth.uid();

  IF user_org_id IS NULL OR user_org_id != org_id THEN
    RAISE EXCEPTION 'Access denied to organization %', org_id;
  END IF;

  -- Get current period start from subscription
  SELECT current_period_start INTO period_start_ts
  FROM subscriptions WHERE organization_id = org_id;

  IF period_start_ts IS NULL THEN
    period_start_ts := date_trunc('month', NOW());
  END IF;

  SELECT jsonb_object_agg(metric, value) INTO result
  FROM (
    SELECT metric, SUM(value) as value
    FROM usage_records
    WHERE organization_id = org_id
      AND period_start >= period_start_ts
    GROUP BY metric
  ) sub;

  RETURN COALESCE(result, '{}'::jsonb);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =====================================================
-- UPDATED_AT TRIGGERS
-- =====================================================

CREATE TRIGGER update_plans_updated_at
  BEFORE UPDATE ON plans
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_subscriptions_updated_at
  BEFORE UPDATE ON subscriptions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_invoices_updated_at
  BEFORE UPDATE ON invoices
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_payment_methods_updated_at
  BEFORE UPDATE ON payment_methods
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_billing_addresses_updated_at
  BEFORE UPDATE ON billing_addresses
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_subscription_add_ons_updated_at
  BEFORE UPDATE ON subscription_add_ons
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
