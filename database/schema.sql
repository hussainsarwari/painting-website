-- Aria — MySQL schema
-- Prefer: npm run db:setup
-- Or: mysql -u root -p aria < database/schema.sql

CREATE TABLE IF NOT EXISTS quote_requests (
  id CHAR(36) PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  property_type VARCHAR(80) NOT NULL,
  service_type VARCHAR(80) NOT NULL,
  property_address VARCHAR(255) NOT NULL,
  estimated_project_size VARCHAR(80) DEFAULT NULL,
  preferred_start_date DATE DEFAULT NULL,
  message TEXT,
  status VARCHAR(32) NOT NULL DEFAULT 'new',
  admin_notes TEXT,
  source VARCHAR(64) DEFAULT 'website',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id CHAR(36) PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL,
  phone VARCHAR(40) DEFAULT NULL,
  subject VARCHAR(160) DEFAULT NULL,
  message TEXT NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'new',
  admin_notes TEXT,
  source VARCHAR(64) DEFAULT 'website',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Indexes (ignore errors if they already exist on re-run)
CREATE INDEX idx_quote_requests_status ON quote_requests (status, created_at);
CREATE INDEX idx_contact_messages_status ON contact_messages (status, created_at);

-- CMS: editable homepage / site copy + images (JSON payloads)
CREATE TABLE IF NOT EXISTS site_content (
  content_key VARCHAR(64) PRIMARY KEY,
  payload JSON NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Quote status values: new, contacted, quoted, won, lost, archived
-- Contact status values: new, read, replied, archived

-- If upgrading an existing database:
-- ALTER TABLE quote_requests ADD COLUMN admin_notes TEXT;
-- ALTER TABLE contact_messages ADD COLUMN admin_notes TEXT;
