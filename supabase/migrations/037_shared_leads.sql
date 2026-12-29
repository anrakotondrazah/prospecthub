-- Migration 037: Deduplication inter-clients (shared_leads)
-- Permet de detecter les leads partages entre organisations

-- Table principale: hash des identifiants pour RGPD
CREATE TABLE IF NOT EXISTS shared_leads (
  id SERIAL PRIMARY KEY,
  email_hash VARCHAR(64) NOT NULL,
  phone_hash VARCHAR(64),
  organizations_count INT DEFAULT 1,
  first_seen_at TIMESTAMPTZ DEFAULT NOW(),
  last_seen_at TIMESTAMPTZ DEFAULT NOW(),
  quality_score SMALLINT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(email_hash)
);

CREATE INDEX IF NOT EXISTS idx_shared_leads_phone ON shared_leads(phone_hash) WHERE phone_hash IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_shared_leads_orgs_count ON shared_leads(organizations_count) WHERE organizations_count > 1;

-- Table pivot: quelles organisations ont quels leads partages
CREATE TABLE IF NOT EXISTS shared_leads_organizations (
  id SERIAL PRIMARY KEY,
  shared_lead_id INT NOT NULL REFERENCES shared_leads(id) ON DELETE CASCADE,
  organization_id INT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  lead_id INT NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(shared_lead_id, organization_id),
  UNIQUE(lead_id)
);

CREATE INDEX IF NOT EXISTS idx_slo_shared_lead ON shared_leads_organizations(shared_lead_id);
CREATE INDEX IF NOT EXISTS idx_slo_organization ON shared_leads_organizations(organization_id);
CREATE INDEX IF NOT EXISTS idx_slo_lead ON shared_leads_organizations(lead_id);

-- Fonction de hash securise pour emails/phones (SHA-256)
CREATE OR REPLACE FUNCTION hash_identifier(identifier TEXT)
RETURNS VARCHAR(64) AS $$
BEGIN
  IF identifier IS NULL OR identifier = '' THEN
    RETURN NULL;
  END IF;
  RETURN encode(digest(LOWER(TRIM(identifier)), 'sha256'), 'hex');
END;
$$ LANGUAGE plpgsql IMMUTABLE SECURITY DEFINER
SET search_path = pg_catalog, public;

REVOKE ALL ON FUNCTION hash_identifier(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION hash_identifier(TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION hash_identifier(TEXT) TO service_role;

-- Trouver un shared_lead par email (sans exposer l'email)
CREATE OR REPLACE FUNCTION find_shared_lead_by_email(p_email TEXT)
RETURNS TABLE(id INT, organizations_count INT) AS $$
BEGIN
  RETURN QUERY
  SELECT sl.id, sl.organizations_count
  FROM shared_leads sl
  WHERE sl.email_hash = hash_identifier(p_email);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, public;

REVOKE ALL ON FUNCTION find_shared_lead_by_email(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION find_shared_lead_by_email(TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION find_shared_lead_by_email(TEXT) TO service_role;

-- Creer un shared_lead
CREATE OR REPLACE FUNCTION create_shared_lead(p_email TEXT, p_phone TEXT DEFAULT NULL)
RETURNS TABLE(id INT) AS $$
DECLARE
  v_id INT;
BEGIN
  INSERT INTO shared_leads (email_hash, phone_hash)
  VALUES (hash_identifier(p_email), hash_identifier(p_phone))
  ON CONFLICT (email_hash) DO UPDATE SET
    last_seen_at = NOW(),
    updated_at = NOW()
  RETURNING shared_leads.id INTO v_id;

  RETURN QUERY SELECT v_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, public;

REVOKE ALL ON FUNCTION create_shared_lead(TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION create_shared_lead(TEXT, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION create_shared_lead(TEXT, TEXT) TO service_role;

-- RLS: Chaque org voit seulement ses propres liens
ALTER TABLE shared_leads_organizations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users see own org shared leads" ON shared_leads_organizations
  FOR SELECT USING (
    organization_id IN (
      SELECT organization_id FROM profiles WHERE id = auth.uid()
    )
  );

CREATE POLICY "Users insert own org shared leads" ON shared_leads_organizations
  FOR INSERT WITH CHECK (
    organization_id IN (
      SELECT organization_id FROM profiles WHERE id = auth.uid()
    )
  );

CREATE POLICY "Users delete own org shared leads" ON shared_leads_organizations
  FOR DELETE USING (
    organization_id IN (
      SELECT organization_id FROM profiles WHERE id = auth.uid()
    )
  );

CREATE POLICY "Users update own org shared leads" ON shared_leads_organizations
  FOR UPDATE USING (
    organization_id IN (
      SELECT organization_id FROM profiles WHERE id = auth.uid()
    )
  );

-- shared_leads elle-meme: lecture publique (donnees hashees seulement)
-- Pas besoin de RLS restrictive car contient uniquement des hashs anonymes
-- mais on peut quand meme restreindre aux users authentifies
ALTER TABLE shared_leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read shared_leads linked to their org" ON shared_leads
  FOR SELECT TO authenticated USING (
    id IN (
      SELECT slo.shared_lead_id
      FROM shared_leads_organizations slo
      WHERE slo.organization_id IN (
        SELECT organization_id FROM profiles WHERE id = auth.uid()
      )
    )
  );

CREATE POLICY "Service role can manage shared_leads" ON shared_leads
  FOR ALL TO service_role USING (true) WITH CHECK (true);

-- Trigger pour updated_at
CREATE OR REPLACE FUNCTION update_shared_leads_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql
SET search_path = pg_catalog, public;

CREATE TRIGGER trigger_shared_leads_updated_at
  BEFORE UPDATE ON shared_leads
  FOR EACH ROW
  EXECUTE FUNCTION update_shared_leads_updated_at();
