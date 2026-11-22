-- Sample leads for local admin testing.
-- Prefer: npm run db:setup
-- Or: mysql -u root -p aria < database/seed.sql

INSERT INTO quote_requests (
  id, full_name, email, phone, property_type, service_type, property_address,
  estimated_project_size, message, status, source
) VALUES
(
  '11111111-1111-4111-8111-111111111111',
  'Amelia Chen',
  'amelia.chen@example.com',
  '4165550101',
  'condo',
  'interior-painting',
  '88 Harbour St, Toronto',
  'few-rooms',
  'Living room and hallway. Building requires elevator booking.',
  'new',
  'seed'
),
(
  '22222222-2222-4222-8222-222222222222',
  'Daniel Rossi',
  'daniel.rossi@example.com',
  '4165550102',
  'house',
  'exterior-painting',
  '14 Beaches Ave, Toronto',
  'exterior',
  'South elevation and trim. Prefer late spring.',
  'contacted',
  'seed'
),
(
  '33333333-3333-4333-8333-333333333333',
  'Sofia Martins',
  'sofia.martins@example.com',
  '4165550103',
  'house',
  'cabinet-painting',
  '9 Morse St, Leslieville',
  'single-room',
  'Kitchen cabinets, existing boxes are sound.',
  'quoted',
  'seed'
)
ON DUPLICATE KEY UPDATE full_name = VALUES(full_name);

INSERT INTO contact_messages (
  id, full_name, email, phone, subject, message, status, source
) VALUES
(
  '44444444-4444-4444-8444-444444444444',
  'Jordan Blake',
  'jordan.blake@example.com',
  '4165550104',
  'Insurance certificate',
  'Can you send a COI for our condo board before we book an estimate?',
  'new',
  'seed'
),
(
  '55555555-5555-4555-8555-555555555555',
  'Priya Shah',
  'priya.shah@example.com',
  NULL,
  'After-hours commercial work',
  'We run a shop on Queen West and would need evening painting.',
  'read',
  'seed'
)
ON DUPLICATE KEY UPDATE full_name = VALUES(full_name);

-- CMS rows are optional; the app falls back to lib/cms/defaults.js when empty.
