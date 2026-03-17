-- Initial schema for Deal AI production deployment.
-- Tables mirror the in-memory model and include constraints/indexes for reliability.

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    website TEXT NOT NULL,
    phone TEXT,
    city TEXT,
    state TEXT,
    timezone TEXT NOT NULL DEFAULT 'America/New_York',
    setup_completed BOOLEAN NOT NULL DEFAULT FALSE,
    preferred_contact_disclosure TEXT NOT NULL,
    business_hours TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    daily_digest_recipients TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('owner','manager','rep')),
    title TEXT NOT NULL,
    initials TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    phone TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (organization_id, email)
);

CREATE TABLE vehicles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    stock_number TEXT NOT NULL,
    vin TEXT NOT NULL,
    year INTEGER NOT NULL CHECK (year >= 1900),
    make TEXT NOT NULL,
    model TEXT NOT NULL,
    trim TEXT,
    body_style TEXT,
    price INTEGER NOT NULL,
    mileage INTEGER,
    status TEXT NOT NULL CHECK (status IN ('available','hold','sold')),
    color TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (organization_id, stock_number),
    UNIQUE (organization_id, vin)
);

CREATE TABLE leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    status TEXT NOT NULL CHECK (status IN (
        'new','engaged','hot','awaiting_customer','appointment_set','nurture','closed_won','closed_lost'
    )),
    source TEXT NOT NULL,
    assigned_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    vehicle_id UUID REFERENCES vehicles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_inbound_at TIMESTAMPTZ,
    next_action_at TIMESTAMPTZ,
    tags TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    intent_summary TEXT,
    last_channel TEXT NOT NULL DEFAULT 'web_chat',
    ai_paused_until TIMESTAMPTZ,
    consent_sms_opt_in BOOLEAN NOT NULL DEFAULT FALSE,
    consent_sms_opt_in_at TIMESTAMPTZ,
    consent_source TEXT,
    CHECK (email IS NOT NULL OR phone IS NOT NULL)
);

CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
    summary TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
    channel TEXT NOT NULL CHECK (channel IN ('web_chat','sms','email','note','system')),
    author_type TEXT NOT NULL CHECK (author_type IN ('customer','user','ai','system')),
    author_name TEXT NOT NULL,
    body TEXT NOT NULL,
    metadata JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    delivered_at TIMESTAMPTZ
);

CREATE TABLE tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('follow_up','appointment','handoff','compliance')),
    status TEXT NOT NULL CHECK (status IN ('open','done')),
    due_at TIMESTAMPTZ NOT NULL,
    owner_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE audit_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    action TEXT NOT NULL,
    actor_type TEXT NOT NULL CHECK (actor_type IN ('user','ai','system')),
    actor_id UUID,
    actor_name TEXT NOT NULL,
    subject_type TEXT NOT NULL,
    subject_id UUID,
    detail TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_org ON leads(organization_id);
CREATE INDEX idx_leads_assigned_user ON leads(assigned_user_id);
CREATE INDEX idx_conversations_lead ON conversations(lead_id);
CREATE INDEX idx_messages_conversation ON messages(conversation_id);
CREATE INDEX idx_messages_channel ON messages(channel);
CREATE INDEX idx_tasks_lead ON tasks(lead_id);
CREATE INDEX idx_audit_org ON audit_events(organization_id);
CREATE INDEX idx_users_org_role ON users(organization_id, role);

CREATE OR REPLACE FUNCTION refresh_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_users_updated_at
BEFORE UPDATE ON users
FOR EACH ROW EXECUTE FUNCTION refresh_updated_at();

CREATE TRIGGER trigger_vehicles_updated_at
BEFORE UPDATE ON vehicles
FOR EACH ROW EXECUTE FUNCTION refresh_updated_at();

CREATE TRIGGER trigger_leads_updated_at
BEFORE UPDATE ON leads
FOR EACH ROW EXECUTE FUNCTION refresh_updated_at();

CREATE TRIGGER trigger_tasks_updated_at
BEFORE UPDATE ON tasks
FOR EACH ROW EXECUTE FUNCTION refresh_updated_at();
